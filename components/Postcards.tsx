"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { testimonials } from "@/lib/site";

// Client reviews as postcards, all on show. When the row scrolls into view the cards
// are dealt onto the table (movement only; they are always visible), and a card
// straightens and lifts when you point at it.
const tilt = [-2.5, 1.5, -1];

export default function Postcards() {
  const reduce = useReducedMotion();

  return (
    <div className="postcards">
      <div className="postcards-intro">
        <h2>Postcards from our travellers</h2>
        <p>Words from people Avila has looked after, in their own words.</p>
      </div>

      <ul className="postcard-row">
        {testimonials.map((t, i) => (
          <motion.li
            key={t.name}
            className="postcard"
            style={{ rotate: tilt[i % tilt.length] }}
            initial={reduce ? false : { y: 48, rotate: tilt[i % tilt.length] * 3 }}
            whileInView={{ y: 0, rotate: tilt[i % tilt.length] }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 140, damping: 18, delay: i * 0.12 }}
            whileHover={reduce ? undefined : { rotate: 0, y: -8, transition: { type: "spring", stiffness: 300, damping: 22 } }}
          >
            <figure>
              <div className="pc-head">
                <div className="pc-stamp">
                  <div className="pc-stamp-inner">
                    <Image src={t.stamp} alt="" fill sizes="80px" />
                  </div>
                </div>
                <svg className="pc-postmark" viewBox="0 0 120 120" aria-hidden="true">
                  <defs><path id={`pm-${i}`} d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" /></defs>
                  <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  <text fontSize="11" letterSpacing="2" fill="currentColor"><textPath href={`#pm-${i}`}>AVILA TOURS &amp; TRAVELS · INDIA ·</textPath></text>
                  <text x="60" y="58" textAnchor="middle" fontSize="10" fill="currentColor">{t.trip.split(" ").slice(-1)[0]}</text>
                  <text x="60" y="72" textAnchor="middle" fontSize="9" fill="currentColor">AIR MAIL</text>
                </svg>
              </div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="pc-lines">
                <span><small>From</small>{t.name}</span>
                <span><small>Trip</small>{t.trip}</span>
              </figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
