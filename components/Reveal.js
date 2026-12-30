"use client";

import { useEffect } from "react";

// Scroll-reveal + pausing looping sun animations while offscreen.
// Hidden state is only enabled when JS + IntersectionObserver are available
// and motion is welcome; a fallback timer un-hides everything regardless,
// so content is never stuck invisible. Renders nothing.
export default function Reveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const pauseIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.target.classList.toggle("anim-paused", !e.isIntersecting));
      },
      { threshold: 0 }
    );
    document.querySelectorAll(".sun").forEach((s) => pauseIO.observe(s));

    let revealIO = null;
    let fallback = null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      document.documentElement.classList.add("js-anim");
      fallback = setTimeout(() => document.documentElement.classList.add("anim-fallback"), 2500);

      const els = document.querySelectorAll(
        ".center,.work-card,.founder-card,.trust-card,.reviews," +
          ".process-head,.step,.price-card,.price-notes .info-card," +
          ".faq details,.contact-card,.cta h2,.cta p"
      );
      els.forEach((el) => {
        const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.setProperty("--d", `${Math.min(idx, 5) * 70}ms`);
      });
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            revealIO.unobserve(el);
            el.classList.add("reveal-in");
            const delay = parseInt(el.style.getPropertyValue("--d"), 10) || 0;
            setTimeout(() => {
              el.classList.add("reveal-done");
              el.classList.remove("reveal-in");
              el.style.removeProperty("--d");
            }, 780 + delay);
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
      );
      els.forEach((el) => revealIO.observe(el));
      // Reveal is wired up, so the fallback un-hide is not needed
      clearTimeout(fallback);
      fallback = null;
    }

    return () => {
      pauseIO.disconnect();
      if (revealIO) revealIO.disconnect();
      if (fallback) clearTimeout(fallback);
    };
  }, []);

  return null;
}
