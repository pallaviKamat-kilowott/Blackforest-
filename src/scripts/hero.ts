import { $, $$, gsap, reduce } from './motion';
import { splitLines, playSplit } from './split-text';

const hero = $('[data-hero]');
if (hero) {
  const slides = $$('.hero__slide', hero);
  const vids = slides.map((s) => $<HTMLVideoElement>('video', s));
  const h1 = $('[data-hero-h1]', hero);
  const lbl = $('[data-hero-lbl]', hero);
  const num = $('[data-hero-n]', hero);
  let cur = 0;
  let timer: number | undefined;
  let headTimer: number | undefined;

  const dur = (i: number) => (parseFloat(slides[i].dataset.dur || '') || 7) * 1000;
  const headline = (i: number) => (slides[i].dataset.h || '').split('|');

  /** Videos load their source only when needed (CLAUDE.md: preload none until visible). */
  const prep = (i: number) => {
    const v = vids[i];
    if (!v || v.querySelector('source')) return;
    const s = document.createElement('source');
    s.src = v.dataset.src || '';
    s.type = 'video/mp4';
    v.appendChild(s);
    v.preload = 'auto';
    v.load();
  };
  const play = (i: number) => {
    const v = vids[i];
    if (!v || reduce) return;
    prep(i);
    try { v.currentTime = 0; } catch { /* not seekable yet */ }
    v.play().catch(() => {});
  };

  const setHeadline = (i: number) => {
    if (!h1) return;
    const lines = headline(i);
    if (reduce) { h1.innerHTML = lines.join('<br>'); return; }
    clearTimeout(headTimer);
    h1.classList.add('is-out');
    headTimer = window.setTimeout(() => {
      h1.classList.remove('is-out', 'is-split');
      h1.innerHTML = splitLines(lines);
      h1.setAttribute('aria-label', lines.join(' '));
      playSplit(h1);
    }, 520);
  };

  const schedule = () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => (document.hidden ? schedule() : go((cur + 1) % slides.length)), dur(cur));
  };

  const go = (i: number) => {
    if (i === cur) { schedule(); return; }
    cur = i;
    prep((cur + 1) % slides.length);
    slides[cur].classList.add('is-on');
    play(cur);
    setHeadline(cur);
    if (lbl) lbl.textContent = slides[cur].dataset.l || '';
    if (num) num.textContent = `0${cur + 1} / 0${slides.length}`;
    slides.forEach((s, k) => {
      if (k === cur) return;
      const done = () => { if (k !== cur) { s.classList.remove('is-on'); vids[k]?.pause(); } };
      if (reduce) { s.style.opacity = '0'; done(); } else gsap.to(s, { opacity: 0, duration: 1.6, ease: 'power2.inOut', onComplete: done });
    });
    if (reduce) slides[cur].style.opacity = '1';
    else gsap.fromTo(slides[cur], { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.inOut' });
    if (!reduce) schedule();
  };

  $('[data-hero-prev]', hero)?.addEventListener('click', () => go((cur - 1 + slides.length) % slides.length));
  $('[data-hero-next]', hero)?.addEventListener('click', () => go((cur + 1) % slides.length));

  // Entry headline
  if (h1 && !reduce) {
    const lines = headline(0);
    h1.innerHTML = splitLines(lines);
    h1.setAttribute('aria-label', lines.join(' '));
    playSplit(h1);
  }
  slides[0].style.opacity = '1';
  play(0);
  if (slides.length > 1 && !reduce) { prep(1); schedule(); }

  // Pause the active video off-screen.
  new IntersectionObserver((es) => es.forEach((e) => {
    const v = vids[cur];
    if (!v || reduce) return;
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  })).observe(hero);

  if (!reduce) {
    gsap.to($('.hero__grid', hero), { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to($('.hero__media', hero), { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }
}
