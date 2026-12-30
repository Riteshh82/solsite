"use client";

import { useState } from "react";
import SunLogo from "./SunLogo";

const LINKS = [
  ["#services", "Services"],
  ["#work", "Work"],
  ["#trust", "Why solsite"],
  ["#pricing", "Pricing"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top" aria-label="solsite home">
          <SunLogo className="sun" />
          <span>
            solsite<span className="dot">.</span>
            <small>websites with sunshine</small>
          </span>
        </a>
        <nav className={open ? "navlinks open" : "navlinks"} aria-label="Main">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn small" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">
          Start a project <span className="arrow" aria-hidden="true">→</span>
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
