import { $, $$ } from './motion';

// Open/close
$$('[data-drop]').forEach((dd) => {
  const btn = $<HTMLButtonElement>('button', dd)!;
  let t: number;
  const open = () => {
    clearTimeout(t);
    dd.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drop-open');
  };
  const close = () => {
    dd.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drop-open');
  };
  dd.addEventListener('mouseenter', open);
  dd.addEventListener('mouseleave', () => (t = window.setTimeout(close, 180)));
  btn.addEventListener('click', () => (dd.classList.contains('is-open') ? close() : open()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dd.classList.contains('is-open')) {
      close();
      btn.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!dd.contains(e.target as Node)) close();
  });
  // Tabbing out of the panel closes it.
  dd.addEventListener('focusout', (e) => {
    if (!dd.contains((e as FocusEvent).relatedTarget as Node | null)) close();
  });
});

// Feature card follows the hovered/focused solution
interface Feat { href: string; k: string; t: string; l: string }
const card = $<HTMLAnchorElement>('[data-feat-card]');
const src = document.getElementById('mega-feat');
if (card && src) {
  let data: Record<string, Feat> = {};
  try { data = JSON.parse(src.textContent || '{}'); } catch { /* leave empty */ }
  const imgs = $$('[data-feat-img]', card);
  const k = $('[data-feat-k]', card)!;
  const t = $('[data-feat-t]', card)!;
  const l = $('[data-feat-l]', card)!;
  let cur = 'default';
  const show = (key: string) => {
    const x = data[key];
    if (key === cur || !x) return;
    cur = key;
    imgs.forEach((im) => im.classList.toggle('is-on', im.dataset.featImg === key));
    card.href = x.href;
    k.textContent = x.k;
    t.textContent = x.t;
    l.textContent = x.l;
  };
  $$('.mega__a[data-feat]').forEach((a) => {
    const key = a.dataset.feat!;
    a.addEventListener('mouseenter', () => show(key));
    a.addEventListener('focus', () => show(key));
  });
  $('#mega')?.addEventListener('mouseleave', () => show('default'));
}
