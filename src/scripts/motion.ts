import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** True when the visitor asked for reduced motion. Every animation module must check this. */
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const $ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => ctx.querySelector<T>(sel);
export const $$ = <T extends Element = HTMLElement>(sel: string, ctx: ParentNode = document) => Array.from(ctx.querySelectorAll<T>(sel));

/** Shared Lenis instance (null under reduced motion). Set by smooth-scroll.ts. */
export const state: { lenis: Lenis | null } = { lenis: null };

export const headerHeight = () => $('[data-hdr]')?.offsetHeight || 72;

export function scrollToEl(el: Element | null) {
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - headerHeight() - 12;
  if (state.lenis) state.lenis.scrollTo(y);
  else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
}
