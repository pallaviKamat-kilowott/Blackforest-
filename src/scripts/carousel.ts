import { $, $$, reduce } from './motion';

// Solutions carousel: arrows, progress bar, mouse drag with snap. Touch uses native scroll-snap.
$$('[data-cx]').forEach((view) => {
  const sec = view.closest('section')!;
  const prev = $<HTMLButtonElement>('[data-cx-prev]', sec)!;
  const next = $<HTMLButtonElement>('[data-cx-next]', sec)!;
  const bar = $('[data-cx-bar]', sec);
  const step = () => { const it = $('.cx__item', view); return it ? it.getBoundingClientRect().width + 24 : 400; };
  const update = () => {
    const max = view.scrollWidth - view.clientWidth;
    prev.disabled = view.scrollLeft < 4;
    next.disabled = view.scrollLeft > max - 4;
    if (bar) {
      const r = view.clientWidth / view.scrollWidth;
      bar.style.width = `${r * 100}%`;
      bar.style.transform = `translateX(${max > 0 ? (view.scrollLeft / max) * ((1 - r) / r) * 100 : 0}%)`;
    }
  };
  const behavior: ScrollBehavior = reduce ? 'auto' : 'smooth';
  prev.addEventListener('click', () => view.scrollBy({ left: -step(), behavior }));
  next.addEventListener('click', () => view.scrollBy({ left: step(), behavior }));
  view.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();

  let down = false, sx = 0, sl = 0, moved = 0;
  view.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = view.scrollLeft; });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    moved = Math.abs(dx);
    if (moved > 5) view.classList.add('is-drag');
    view.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    if (view.classList.contains('is-drag')) {
      view.classList.remove('is-drag');
      view.scrollTo({ left: Math.round(view.scrollLeft / step()) * step(), behavior: 'smooth' });
    }
  });
  view.addEventListener('click', (e) => { if (moved > 5) { e.preventDefault(); moved = 0; } }, true);
});
