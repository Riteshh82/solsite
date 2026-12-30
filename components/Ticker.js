"use client";

import { useEffect, useRef } from "react";

const ITEMS = [
  "Web Development",
  "App Development",
  "AI & Automation",
  "UI/UX Design",
  "E-commerce",
  "Care & Hosting",
  "Fast on Weak Internet",
  "WhatsApp Enquiries",
];

export default function Ticker() {
  const trackRef = useRef(null);

  // Pause the loop while offscreen (saves battery/CPU)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => track.classList.toggle("anim-paused", !e.isIntersecting));
      },
      { threshold: 0 }
    );
    io.observe(track.parentElement);
    return () => io.disconnect();
  }, []);

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" ref={trackRef}>
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i}>
            {item} <i></i>
          </span>
        ))}
      </div>
    </div>
  );
}
