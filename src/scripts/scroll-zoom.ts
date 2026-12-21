import { $, $$, gsap, reduce } from './motion';

// Pinned clip-path video. Plays only while visible, never under reduced motion.
$$('[data-vx]').forEach((sec) => {
  const vid = $<HTMLVideoElement>('[data-vx-vid]', sec)!;
  const frame = $('[data-vx-frame]', sec)!;
  const shade = $('.vx__shade', sec);
  const words = $$('.vx__w>span', sec);

  if (!reduce) {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        if (!vid.querySelector('source')) {
          const s = document.createElement('source');
          s.src = vid.dataset.src || '';
          s.type = 'video/mp4';
          vid.appendChild(s);
          vid.preload = 'auto';
          vid.load();
        }
        vid.play().catch(() => {});
      } else vid.pause();
    }), { threshold: 0.05 }).observe(sec);
  }

  if (reduce) {
    words.forEach((s) => (s.style.transform = 'none'));
    if (shade) shade.style.opacity = '1';
    return;
  }

  const mm = gsap.matchMedia();
  mm.add({ phone: '(max-width: 640px)', tab: '(min-width: 641px) and (max-width: 1024px)', desk: '(min-width: 1025px)' }, (ctx) => {
    const c = ctx.conditions as Record<string, boolean>;
    const from = c.phone ? 'inset(22% 6% 22% 6% round 0px)' : c.tab ? 'inset(10% 8% 10% 8% round 0px)' : 'inset(16% 20% 16% 20% round 0px)';
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: '+=110%', scrub: true, pin: true, anticipatePin: 1 } })
      .fromTo(frame, { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
      .fromTo(vid, { scale: 1.18 }, { scale: 1, ease: 'none' }, 0)
      .to(shade, { opacity: 1, duration: 0.4, ease: 'none' }, 0.35)
      .fromTo($('.vx__cap p', sec), { yPercent: 35, scale: 0.92 }, { yPercent: 0, scale: 1, duration: 0.7, ease: 'none' }, 0.3)
      .fromTo(words, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 0.3, stagger: 0.03, ease: 'power2.out' }, 0.4);
  });
});
