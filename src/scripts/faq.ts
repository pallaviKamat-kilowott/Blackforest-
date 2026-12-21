import { $, $$, gsap, ScrollTrigger, reduce } from './motion';

// <details> with a smooth height animation. Without JS, or under reduced motion, it is a plain <details>.
$$<HTMLDetailsElement>('.qa').forEach((qa) => {
  const summary = $('summary', qa)!;
  const body = $('.qa__a', qa)!;
  summary.addEventListener('click', (e) => {
    if (reduce) return;
    e.preventDefault();
    if (qa.open) {
      gsap.to(body, { height: 0, duration: 0.4, ease: 'power3.inOut', onComplete: () => { qa.open = false; body.style.height = ''; ScrollTrigger.refresh(); } });
    } else {
      qa.open = true;
      gsap.fromTo(body, { height: 0 }, { height: body.scrollHeight, duration: 0.5, ease: 'power3.out', onComplete: () => { body.style.height = ''; ScrollTrigger.refresh(); } });
    }
  });
});
