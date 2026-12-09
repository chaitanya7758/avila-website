"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import TiltCard from "@/components/TiltCard";
import { trips } from "@/lib/site";
import { planTrip } from "@/lib/plan";

const filters = [
  { key: "All", label: "All" },
  { key: "International", label: "International" },
  { key: "Domestic", label: "In India" },
] as const;

// Keep the first view short: a mix of the most-asked-for international and domestic trips.
const featured = ["Europe Classic", "Bali", "Dubai", "Turkey", "Kerala", "Ladakh", "Tamil Nadu", "Sri Lanka"];

export default function Tours() {
  const [region, setRegion] = useState<(typeof filters)[number]["key"]>("All");
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();

  const matching = trips.filter((t) => region === "All" || t.region === region);
  const shown = region === "All" && !showAll
    ? featured.map((n) => trips.find((t) => t.name === n)!).filter(Boolean)
    : matching;

  return (
    <>
      <div className="filters" role="group" aria-label="Show holidays">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={region === f.key}
            className={region === f.key ? "on" : ""}
            onClick={() => setRegion(f.key)}
          >
            {region === f.key && (
              <motion.span layoutId="filter-pill" className="pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
            )}
            <span className="label">{f.label}</span>
          </button>
        ))}
      </div>
      <motion.ul className="tours" layout={!reduce}>
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((t) => (
            <motion.li
              key={t.name}
              className="tour"
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" onClick={() => planTrip(t.option)} aria-label={`Plan a ${t.name} holiday`}>
                <TiltCard className="tilt">
                  <div className="arch tour-arch">
                    <Image src={t.photo} alt="" fill sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 280px" />
                    <span className="tour-region">{t.region === "Domestic" ? "India" : "International"}</span>
                  </div>
                </TiltCard>
                <h3>{t.name}</h3>
                <p>{t.route}</p>
                <p className="tour-meta">{t.duration === "Flexible" ? "Your dates, your pace" : `${t.duration}, ${t.stay} hotels`}</p>
                <span className="tour-cta">Plan this trip</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {region === "All" && !showAll && (
        <div className="more">
          <button type="button" className="btn outline" onClick={() => setShowAll(true)}>Show all {trips.length} holidays</button>
        </div>
      )}
    </>
  );
}
