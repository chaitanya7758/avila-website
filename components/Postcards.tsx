"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { testimonials } from "@/lib/site";

// Client reviews as a small stack of postcards. "Next postcard" (or a swipe)
// sends the top card flying off and tucks it in at the back of the pile.
const resting = [
  { x: 0, y: 0, rotate: -1.5, scale: 1 },
  { x: 18, y: 12, rotate: 3, scale: 0.97 },
  { x: -16, y: 22, rotate: -5, scale: 0.94 },
];

export default function Postcards() {
  const [order, setOrder] = useState(testimonials.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();

  function next(d = 1) {
    if (leaving !== null) return;
    if (reduce) { setOrder((o) => [...o.slice(1), o[0]]); return; }
    setDir(d);
    setLeaving(order[0]);
  }
  function previous() {
    if (leaving !== null) return;
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  }
  function onDragEnd(_: unknown, info: PanInfo) {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 500) next(info.offset.x > 0 ? 1 : -1);
  }

  const top = order[0];

  return (
    <div className="postcards">
      <div className="postcards-intro">
        <h2>Postcards from our travellers</h2>
        <p>Words from people Avila has looked after, in their own words.</p>
        <div className="deck-controls">
          <button type="button" className="btn outline small" onClick={previous} aria-label="Previous postcard">Previous</button>
          <button type="button" className="btn night small" onClick={() => next()}>Next postcard</button>
        </div>
        <p className="deck-count" aria-live="polite">Postcard {top + 1} of {testimonials.length}</p>
      </div>

      <div className="deck" role="group" aria-roledescription="carousel" aria-label="Client postcards">
        {testimonials.map((t, i) => {
          const pos = order.indexOf(i);
          const isTop = i === top;
          const isLeaving = i === leaving;
          const rest = resting[Math.min(pos, resting.length - 1)];
          return (
            <motion.figure
              key={t.name}
              className="postcard"
              aria-hidden={!isTop}
              style={{ zIndex: isLeaving ? 10 : testimonials.length - pos }}
              initial={false}
              animate={isLeaving ? { x: `${dir * 115}%`, y: -30, rotate: dir * 16, scale: 1 } : rest}
              transition={isLeaving ? { duration: 0.42, ease: [0.4, 0, 0.6, 1] } : { type: "spring", stiffness: 260, damping: 26 }}
              onAnimationComplete={() => {
                if (isLeaving) {
                  setOrder((o) => [...o.slice(1), o[0]]);
                  setLeaving(null);
                }
              }}
              drag={isTop && !reduce && leaving === null ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragEnd={onDragEnd}
              whileDrag={{ cursor: "grabbing" }}
            >
              <div className="pc-message">
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <p className="pc-sign">{t.name}</p>
              </div>
              <div className="pc-address">
                <div className="pc-stamp">
                  <div className="pc-stamp-inner">
                    <Image src={t.stamp} alt="" fill sizes="90px" />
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
                <dl className="pc-lines">
                  <div><dt>From</dt><dd>{t.name}</dd></div>
                  <div><dt>Trip</dt><dd>{t.trip}</dd></div>
                  <div><dt>To</dt><dd>Ms. Laxmi and the Avila team</dd></div>
                </dl>
              </div>
            </motion.figure>
          );
        })}
      </div>
    </div>
  );
}
