import { $$, reduce } from './motion';
import { playSplit } from './split-text';

// Word-by-word reveal for any [data-split] heading (the home hero has its own slide logic).
if (!reduce) {
  $$('[data-split]:not([data-hero-h1])').forEach((el) => {
    const text = el.textContent?.trim() ?? '';
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="split-w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    playSplit(el);
  });
}
