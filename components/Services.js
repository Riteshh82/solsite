"use client";

import { useEffect, useRef, useState } from "react";
import services from "./services-data.json";
import TechLogo from "./TechLogo";

export default function Services() {
  const [active, setActive] = useState(services[0].key);
  // Panels stay stacked/visible until JS mounts, so content is never
  // hidden for no-JS visitors; after mount only the active panel shows.
  const [mounted, setMounted] = useState(false);
  const tabRefs = useRef({});

  useEffect(() => {
    setMounted(true);
    const onOpenTab = (e) => {
      const key = String(e.detail || "").replace("panel-", "");
      if (services.some((s) => s.key === key)) setActive(key);
    };
    window.addEventListener("solsite:open-tab", onOpenTab);
    return () => window.removeEventListener("solsite:open-tab", onOpenTab);
  }, []);

  const onKeyDown = (e, index) => {
    let next = null;
    if (e.key === "ArrowRight") next = services[(index + 1) % services.length];
    else if (e.key === "ArrowLeft") next = services[(index - 1 + services.length) % services.length];
    else if (e.key === "Home") next = services[0];
    else if (e.key === "End") next = services[services.length - 1];
    if (next) {
      e.preventDefault();
      setActive(next.key);
      tabRefs.current[next.key]?.focus();
    }
  };

  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Services</span>
          <h2>
            Pick a service.
            <br />
            See exactly what&apos;s included.
          </h2>
          <p className="lead">
            No vague promises — each service page below lists what you get, what we deliver, and how
            long it usually takes. Final scope and price are always confirmed in a written quote first.
          </p>
        </div>

        <div className="tabbar" role="tablist" aria-label="solsite services">
          {services.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`tab-${s.key}`}
              aria-controls={`panel-${s.key}`}
              aria-selected={active === s.key}
              tabIndex={active === s.key ? 0 : -1}
              ref={(el) => {
                tabRefs.current[s.key] = el;
              }}
              onClick={() => setActive(s.key)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {services.map((s) => {
          const selected = active === s.key;
          return (
            <div
              key={s.key}
              className={mounted && selected ? "panel panel-in" : "panel"}
              role="tabpanel"
              id={`panel-${s.key}`}
              aria-labelledby={`tab-${s.key}`}
              hidden={mounted && !selected}
            >
              <div className="panel-head">
                <h3>{s.title}</h3>
                <p>{s.intro}</p>
              </div>
              <div className="panel-grid">
                <div className="info-card">
                  <h4>What&apos;s included</h4>
                  <ul>
                    {s.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="info-card">
                  <h4>{s.deliverTitle}</h4>
                  <span className="big">{s.big}</span>
                  <p>{s.deliverText}</p>
                  <ul style={{ marginTop: "12px" }}>
                    {s.deliverList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="tech-title">{s.techTitle}</p>
              <div className="tech-grid">
                {s.techs.map((t) => (
                  <div className="tech" key={t.name}>
                    <div className="box">
                      <TechLogo name={t.name} />
                    </div>
                    <p>{t.name}</p>
                    <small>{t.small}</small>
                  </div>
                ))}
              </div>
              {s.note ? <p className="panel-note">{s.note}</p> : null}
              <div className="panel-cta">
                <a className="btn" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">
                  {s.cta} <span className="arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
