import { $$, gsap, reduce } from './motion';

// Closing CTA: video plays only while visible and never under reduced motion; photo drifts on scroll.
$$<HTMLElement>('[data-fcta]').forEach((sec) => {
  const vid = sec.querySelector<HTMLVideoElement>('[data-fcta-vid]');
  if (vid && !reduce) {
    new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? vid.play().catch(() => {}) : vid.pause())),
      { rootMargin: '200px 0px' },
    ).observe(vid);
  }
  const img = sec.querySelector('[data-fcta-img]');
  if (img && !reduce) {
    gsap.fromTo(img, { yPercent: -6, scale: 1.08 }, {
      yPercent: 6, scale: 1, ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }
});
