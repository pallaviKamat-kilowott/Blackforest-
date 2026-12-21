import Lenis from 'lenis';
import { gsap, ScrollTrigger, reduce, state, scrollToEl, $$ } from './motion';
import { closeMenu } from './mobile-menu';

if (!reduce) {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  state.lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Same-page hash links scroll with a header offset.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a) return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash || url.hash === '#') return;
  const el = document.getElementById(url.hash.slice(1));
  if (!el) return;
  e.preventDefault();
  closeMenu();
  scrollToEl(el);
  history.replaceState(null, '', url.hash);
});

// Landing on /page/#hash
if (location.hash) {
  const el = document.getElementById(location.hash.slice(1));
  if (el) setTimeout(() => scrollToEl(el), 120);
}

// Footer back-to-top
$$('[data-totop]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    if (state.lenis) state.lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }),
);

window.addEventListener('load', () => ScrollTrigger.refresh());
