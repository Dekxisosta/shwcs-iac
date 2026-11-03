"use client";

import { useEffect } from "react";

/**
 * Two page-level effects that need to touch layout directly:
 *  1. Publishes the combined height of the demo bar + header as --chrome (the hero fills the rest of the screen).
 *  2. Parallax on the "Care you can plan around" background image.
 */
export default function PageEffects() {
  useEffect(() => {
    const demo = document.querySelector<HTMLElement>(".demo");
    const header = document.querySelector<HTMLElement>("header");
    const root = document.documentElement;

    const chrome = () =>
      root.style.setProperty("--chrome", `${(demo?.offsetHeight ?? 0) + (header?.offsetHeight ?? 0)}px`);
    chrome();
    window.addEventListener("resize", chrome);
    let ro: ResizeObserver | undefined;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(chrome);
      if (demo) ro.observe(demo);
      if (header) ro.observe(header);
    }
    document.fonts?.ready.then(chrome);

    const sec = document.querySelector<HTMLElement>('[aria-labelledby="trust"]');
    const bg = sec?.querySelector<HTMLElement>(".px-bg");
    let cleanupParallax = () => {};

    if (sec && bg && !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      const K = 0.25;
      const MAX = 200;
      let tick = false;
      const update = () => {
        tick = false;
        const r = sec.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.bottom < 0 || r.top > vh) return;
        const o = r.top + r.height / 2 - vh / 2;
        const y = Math.max(-MAX, Math.min(MAX, -o * K));
        bg.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
      };
      const req = () => {
        if (!tick) {
          tick = true;
          requestAnimationFrame(update);
        }
      };
      window.addEventListener("scroll", req, { passive: true });
      window.addEventListener("resize", req);
      update();
      cleanupParallax = () => {
        window.removeEventListener("scroll", req);
        window.removeEventListener("resize", req);
      };
    }

    return () => {
      window.removeEventListener("resize", chrome);
      ro?.disconnect();
      cleanupParallax();
    };
  }, []);

  return null;
}
