import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export let lenis: Lenis | null = null;

export function initScroll() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (reducedMotion) return;
  lenis = new Lenis({ duration: 1.05, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView();
}

/** Scoped GSAP setup with cleanup. Skipped entirely for guests who prefer reduced motion. */
export function useGsap(root: RefObject<Element | null>, setup: () => void | (() => void), deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (reducedMotion || !root.current) return;
    let extra: void | (() => void);
    const ctx = gsap.context(() => { extra = setup(); }, root);
    return () => { extra?.(); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Scroll-scrubbed entrance, so scrolling back up plays it in reverse.
 * The trigger must be an element that is not itself transformed (usually the parent).
 */
export function enter(targets: gsap.TweenTarget, trigger: Element | string, from: gsap.TweenVars, o: { start?: string; end?: string; stagger?: number } = {}) {
  gsap.from(targets, {
    ...from, ease: 'power2.out', stagger: o.stagger,
    scrollTrigger: { trigger, start: o.start ?? 'top 92%', end: o.end ?? 'top 40%', scrub: 0.5 },
  });
}

export { gsap, ScrollTrigger };
