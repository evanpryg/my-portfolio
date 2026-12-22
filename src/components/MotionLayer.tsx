"use client";

import { useEffect } from "react";

/**
 * One observer for every `[data-reveal]` on the page. It marks each element
 * `data-in` the first time it enters the screen, including elements that appear
 * later (client navigation, a changed filter). It also lets the marquee pick up
 * speed from the scroll. Everything visual lives in globals.css and cover.css.
 */
export function MotionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = "on";

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const watch = (n: ParentNode) =>
      n.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const r of records)
        for (const n of r.addedNodes)
          if (n instanceof Element) {
            if (n.matches("[data-reveal]:not([data-in])")) io.observe(n);
            watch(n);
          }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Marquee: up to five times its resting speed, easing back when scrolling stops.
    let raf = 0;
    let rate = 1;
    let boost = 0;
    let lastY = window.scrollY;
    const tick = () => {
      rate += (1 + boost - rate) * 0.12;
      boost *= 0.9;
      const done = Math.abs(rate - 1) < 0.02 && boost < 0.02;
      document.querySelectorAll(".marquee-track").forEach((el) =>
        el.getAnimations().forEach((a) => { a.playbackRate = done ? 1 : rate; }));
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      boost = Math.min(4, boost + Math.abs(window.scrollY - lastY) * 0.02);
      lastY = window.scrollY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
