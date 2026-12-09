"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { heroSlides } from "@/lib/site";
import { planTrip } from "@/lib/plan";

// Hero, adapted from two 21st.dev patterns:
// - "Smooth Scroll Hero" (@ishamsu): a photo revealed with a clip-path, then moved by scroll.
//   Here the photo sits in an arch, rises in on load and drifts with a gentle parallax.
// - The rotating destination tabs keep it useful: visitors can pick what they see.
const lines = ["Making the world", "yours to discover."];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  const slide = heroSlides[active];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <header className="hero" id="top" ref={ref}>
      {/* Soft, blurred copy of the current photo fills the background with its colours. */}
      <div className="hero-ambient" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <Image key={s.name} src={s.photo} alt="" fill sizes="40vw" className={i === active ? "on" : ""} />
        ))}
      </div>

      <div className="wrap hero-grid">
        <motion.div className="hero-copy" style={reduce ? undefined : { y: copyY, opacity: fade }}>
          <motion.a
            className="hero-award"
            href="#awards"
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
          >
            <span className="hero-award-icon" aria-hidden="true">★</span>
            <span><b>FTCCI Excellence Award 2026</b> Tourism Promotion &amp; Hospitality</span>
          </motion.a>
          <h1 aria-label={lines.join(" ")}>
            {lines.map((line, i) => (
              <span className="line" key={line} aria-hidden="true">
                <motion.span
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
          >
            <p className="hero-lede">
              Corporate travel, luxury holidays, MICE and trade fair tours, planned by a team with
              more than 25 years in global travel management. For travellers from every corner of India.
            </p>
            <div className="hero-ctas">
              <button type="button" className="btn gold" onClick={() => planTrip()}>Plan a trip</button>
              <a className="btn ghost" href="#holidays">See holidays</a>
            </div>
            <ul className="assurances">
              <li>IATA accredited</li>
              <li>Amadeus GDS partner</li>
              <li>ETOA member 2026</li>
              <li>24/7 travel assistance</li>
            </ul>
          </motion.div>
        </motion.div>

        <div
          className="hero-visual"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="hero-stage">
            <div className="arch-frame" aria-hidden="true" />
            <motion.div
              className="arch hero-arch"
              initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.3, ease, delay: 0.25 }}
            >
              <motion.div className="hero-photo" style={reduce ? undefined : { y: photoY }}>
                {heroSlides.map((s, i) => (
                  <Image
                    key={s.name}
                    src={s.photo}
                    alt={i === active ? s.alt : ""}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 900px) 90vw, 500px"
                    className={i === active ? "on" : ""}
                  />
                ))}
              </motion.div>
            </motion.div>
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
