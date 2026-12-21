import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const MAX_TOTAL = 10 * 1024 * 1024;
const ALLOWED = new Set(['pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'png', 'jpg', 'jpeg', 'dwg', 'dxf', 'zip']);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Each form names itself ("Lead-time check", "Data Center Evolution quote", "Contact"); keep it short and plain.
const FORM_NAME = /^[\w &'.-]{1,80}$/;

// In-memory limiter: fine for one Railway instance. Replace with a shared store if scaled out (PLAN.md TODO).
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW)) hits.delete(k);
  return recent.length > LIMIT;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const env = (k: string) => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];

/** Plain browser form posts (JS off) get a readable page; the script uses fetch with Accept: application/json. */
export const POST: APIRoute = async (ctx) => {
  const res = await handle(ctx);
  if (!(ctx.request.headers.get('accept') ?? '').includes('text/html')) return res;
  const { ok, error } = (await res.clone().json()) as { ok: boolean; error?: string };
  const msg = ok ? 'Thanks. A specialist will reply within one business day.' : `${error ?? 'We could not send that'}. Please go back and try again.`;
  return new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Blackforest Supply</title><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.25rem"><h1 style="font-weight:500">${ok ? 'Request received' : 'Something went wrong'}</h1><p>${esc(msg)}</p><p><a href="/">Back to the home page</a></p>`, {
    status: res.status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
};

const handle: APIRoute = async ({ request, clientAddress }) => {
  let ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '';
  if (!ip) { try { ip = clientAddress; } catch { ip = 'unknown'; } }
  if (limited(ip)) return json({ ok: false, error: 'Too many requests' }, 429);

  let form: FormData;
  try { form = await request.formData(); } catch { return json({ ok: false, error: 'Invalid submission' }, 400); }

  // Honeypot: pretend success so bots learn nothing.
  if (String(form.get('website') ?? '').trim()) return json({ ok: true });

  const fields: Record<string, string> = {};
  const files: File[] = [];
  for (const [k, v] of form.entries()) {
    if (typeof v === 'string') fields[k] = fields[k] ? `${fields[k]}, ${v}` : v.slice(0, 5000);
    else if (v.size > 0) files.push(v);
  }
  delete fields.website;

  if (!FORM_NAME.test(fields.form_name ?? '')) return json({ ok: false, error: 'Unknown form' }, 400);
  if (!EMAIL.test(fields.email ?? '')) return json({ ok: false, error: 'Enter a valid email address' }, 400);

  const total = files.reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL) return json({ ok: false, error: 'Attachments are over the 10 MB limit' }, 413);
  for (const f of files) {
    const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
    if (!ALLOWED.has(ext)) return json({ ok: false, error: `File type .${ext} is not accepted` }, 415);
  }

  const apiKey = env('RESEND_API_KEY'), to = env('QUOTE_TO_EMAIL'), from = env('QUOTE_FROM_EMAIL');
  if (!apiKey || !to || !from) {
    console.error('[quote] RESEND_API_KEY, QUOTE_TO_EMAIL or QUOTE_FROM_EMAIL is not set');
    return json({ ok: false, error: 'We could not send that' }, 500);
  }

  const rows = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `<tr><th align="left" style="padding:4px 12px 4px 0;vertical-align:top">${esc(k)}</th><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('');
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(',').map((s) => s.trim()),
      replyTo: fields.email,
      subject: `${fields.form_name}: ${fields.company || fields.email}`,
      html: `<table>${rows}</table>`,
      attachments: await Promise.all(files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) }))),
    });
    if (error) throw new Error(error.message);
  } catch (e) {
    console.error('[quote] send failed', e);
    return json({ ok: false, error: 'We could not send that' }, 502);
  }
  return json({ ok: true });
};
