import { $$ } from './motion';

// Services panels: the hovered or focused panel expands. (Below 992px CSS shows every panel open.)
const panels = $$('[data-svx-p]');
const on = (p: Element) => panels.forEach((x) => x.classList.toggle('is-on', x === p));
panels.forEach((p) => {
  p.addEventListener('mouseenter', () => on(p));
  p.addEventListener('focusin', () => on(p));
});
