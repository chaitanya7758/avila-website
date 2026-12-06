"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/lib/site";
import { planTrip } from "@/lib/plan";

// Hero: headline on the left, one large arch-framed photo on the right.
// The photo changes every few seconds; the tabs under it let visitors pick one.
export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % heroSlides.length), 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = heroSlides[active];

  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Making the world yours to discover.</h1>
          <p className="hero-lede">
            Tailor-made holidays, corporate travel and visas, planned by a small senior team
            with more than 23 years in travel. For travellers from every corner of India.
          </p>
          <div className="hero-ctas">
            <button type="button" className="btn primary" onClick={() => planTrip()}>Plan a trip</button>
            <a className="btn quiet" href="#holidays">See holidays</a>
          </div>
          <ul className="assurances">
            <li>IATA-accredited agency</li>
            <li>Visas handled in-house</li>
            <li>A real person on call, 24/7</li>
          </ul>
        </div>

        <div
          className="hero-visual"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="arch hero-arch">
            {heroSlides.map((s, i) => (
              <Image
                key={s.name}
                src={s.photo}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 900px) 90vw, 520px"
                className={i === active ? "on" : ""}
                aria-hidden={i !== active}
              />
            ))}
          </div>
          <div className="hero-caption" aria-live="polite">
            <span className="place">{slide.name}</span>
            <span className="note">{slide.note}</span>
          </div>
          <div className="hero-tabs" role="tablist" aria-label="Featured destinations">
            {heroSlides.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={i === active ? "on" : ""}
                onClick={() => setActive(i)}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
