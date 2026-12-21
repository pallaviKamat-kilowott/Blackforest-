import { $ } from './motion';

const hdr = $('[data-hdr]');
const mbar = $('[data-mbar]');
let lastY = window.scrollY;

function onScroll() {
  const y = window.scrollY;
  const dropOpen = document.body.classList.contains('drop-open');
  hdr?.classList.toggle('is-scrolled', y > 40);
  hdr?.classList.toggle('is-hidden', y > 400 && y > lastY && !dropOpen);
  mbar?.classList.toggle('is-on', y > 600);
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
