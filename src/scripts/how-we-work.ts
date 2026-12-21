import { $$, ScrollTrigger, reduce } from './motion';

// Stages light up in order as the section scrolls.
$$('[data-steps]').forEach((list) => {
  const steps = $$('.step', list);
  if (reduce) { steps.forEach((s) => s.classList.add('is-on')); return; }
  steps.forEach((s) => s.style.setProperty('--fill', '0'));
  ScrollTrigger.create({
    trigger: list, start: 'top 75%', end: 'bottom 55%', scrub: true,
    onUpdate: (self) => {
      const p = self.progress * steps.length;
      steps.forEach((s, i) => {
        const f = Math.max(0, Math.min(1, p - i));
        s.style.setProperty('--fill', f.toFixed(3));
        s.classList.toggle('is-on', f > 0.02);
      });
    },
  });
});
