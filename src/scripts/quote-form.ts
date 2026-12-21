import { $, $$, scrollToEl, headerHeight } from './motion';
import { site } from '../config/site';

// Quote forms: friendly inline validation, URL prefill, file label, JSON submit to /api/quote.
// The server is the authority; this only makes the common mistakes cheap to fix.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_TOTAL = 10 * 1024 * 1024;

function validate(scope: ParentNode): boolean {
  let firstBad: HTMLElement | null = null;
  $$<HTMLInputElement>('[required]', scope).forEach((el) => {
    const wrap = el.closest('.f');
    if (!wrap) return;
    const empty = !el.value.trim();
    const bad = empty || (el.type === 'email' && !EMAIL.test(el.value.trim()));
    wrap.classList.toggle('is-err', bad);
    el.setAttribute('aria-invalid', String(bad));
    let msg = $('.err', wrap);
    if (bad && !msg) { msg = document.createElement('span'); msg.className = 'err'; msg.id = `${el.name}-err`; wrap.appendChild(msg); el.setAttribute('aria-describedby', msg.id); }
    if (msg) msg.textContent = bad ? (empty ? 'This field is required' : 'Enter a valid email address') : '';
    if (bad && !firstBad) firstBad = el;
  });
  (firstBad as HTMLElement | null)?.focus();
  return !firstBad;
}

$$<HTMLFormElement>('form[data-quote-form]').forEach((form) => {
  const params = new URLSearchParams(location.search);
  const set = (name: string, v: string) => { const el = form.elements.namedItem(name) as HTMLInputElement | null; if (el) el.value = v; };
  set('page_url', location.href);

  // Prefill from the query string: role, project_type, stage (matched on <option> text or value), scope, product, notes.
  ['project_type', 'stage', 'role'].forEach((k) => {
    const v = params.get(k);
    const el = form.elements.namedItem(k) as HTMLInputElement | HTMLSelectElement | null;
    if (!v || !el) return;
    if (el instanceof HTMLSelectElement) Array.from(el.options).forEach((o) => { if (o.text === v || o.value === v) el.value = o.value; });
    else el.value = v;
  });
  const scopes = [...params.getAll('scope'), ...(params.get('product') ? [params.get('product')!] : [])];
  if (scopes.length) $$<HTMLInputElement>('input[name="scope"]', form).forEach((c) => { if (scopes.includes(c.value)) c.checked = true; });
  const notes = params.get('notes');
  const msg = form.elements.namedItem('message') as HTMLTextAreaElement | null;
  if (notes && msg) msg.value = notes;

  // File label + drag state
  $$('.file', form).forEach((lab) => {
    const input = $<HTMLInputElement>('input', lab)!;
    const txt = $('[data-file-label]', lab)!;
    const base = txt.innerHTML;
    input.addEventListener('change', () => {
      const n = input.files?.length ?? 0;
      if (n) txt.textContent = n === 1 ? input.files![0].name : `${n} files attached`;
      else txt.innerHTML = base;
    });
    ['dragenter', 'dragover'].forEach((ev) => lab.addEventListener(ev, () => lab.classList.add('is-drag')));
    ['dragleave', 'drop'].forEach((ev) => lab.addEventListener(ev, () => lab.classList.remove('is-drag')));
  });

  const errBox = $('[data-form-error]', form.parentElement ?? form);
  const showError = (text: string) => {
    if (!errBox) return;
    errBox.replaceChildren(document.createTextNode(`${text} Please try again or call `));
    const a = document.createElement('a');
    a.href = site.phone.href;
    a.textContent = site.phone.display;
    errBox.append(a, '.');
    errBox.hidden = false;
  };

  // Multi-step forms: Continue validates the current step only; Back never validates.
  const steps = $$('.qstep', form);
  const prog = $$('.qform__prog li', form);
  let cur = 0;
  const go = (i: number) => {
    cur = i;
    steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    prog.forEach((p, j) => p.classList.toggle('is-on', j <= i));
    if (form.getBoundingClientRect().top < headerHeight()) scrollToEl(form);
    const first = $<HTMLElement>('input:not([type=hidden]):not([type=checkbox]):not([tabindex="-1"]),select,textarea', steps[i]);
    if (first && innerWidth > 640) first.focus({ preventScroll: true });
  };
  $$('[data-next]', form).forEach((b) => b.addEventListener('click', () => { if (validate(steps[cur])) go(cur + 1); }));
  $$('[data-prev]', form).forEach((b) => b.addEventListener('click', () => go(cur - 1)));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (errBox) errBox.hidden = true;
    // Enter pressed before the last step acts like Continue.
    if (steps.length && cur < steps.length - 1) { if (validate(steps[cur])) go(cur + 1); return; }
    if (!validate(steps.length ? steps[cur] : form)) return;
    const files = $$<HTMLInputElement>('input[type=file]', form).flatMap((i) => Array.from(i.files ?? []));
    if (files.reduce((n, f) => n + f.size, 0) > MAX_TOTAL) { showError('Attachments are over the 10 MB limit.'); return; }
    const btn = $<HTMLButtonElement>('button[type=submit]', form);
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || 'Request failed');
      const ok = $('[data-form-ok]', form.parentElement ?? form);
      form.hidden = true;
      ok?.classList.add('is-on');
      ok?.scrollIntoView({ block: 'nearest' });
    } catch (err) {
      showError(err instanceof Error && err.message !== 'Request failed' ? `${err.message}.`.replace(/\.\.$/, '.') : 'We could not send that.');
      if (btn) btn.disabled = false;
    }
  });
});
