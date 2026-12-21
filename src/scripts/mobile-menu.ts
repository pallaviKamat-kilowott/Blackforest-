import { $, state } from './motion';

const burger = $<HTMLButtonElement>('.burger');

export function closeMenu() {
  document.body.classList.remove('menu-open');
  burger?.setAttribute('aria-expanded', 'false');
  state.lenis?.start();
}

burger?.addEventListener('click', () => {
  const on = document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', String(on));
  burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  if (on) state.lenis?.stop();
  else state.lenis?.start();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    closeMenu();
    burger?.focus();
  }
});

// Leaving the mobile breakpoint with the menu open would leave scroll locked.
matchMedia('(min-width: 1025px)').addEventListener('change', (m) => {
  if (m.matches) closeMenu();
});
