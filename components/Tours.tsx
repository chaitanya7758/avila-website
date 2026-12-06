"use client";

import { useState } from "react";
import Image from "next/image";
import { trips } from "@/lib/site";
import { planTrip } from "@/lib/plan";

const filters = [
  { key: "All", label: "All" },
  { key: "International", label: "Abroad" },
  { key: "Domestic", label: "In India" },
] as const;

const featured = ["Europe Classic", "Bali", "Dubai", "Turkey", "Kerala", "Ladakh", "Tamil Nadu", "Sri Lanka"];

export default function Tours() {
  const [region, setRegion] = useState<(typeof filters)[number]["key"]>("All");
  const [showAll, setShowAll] = useState(false);
  const matching = trips.filter((t) => region === "All" || t.region === region);
  // Keep the first view short: a mix of the most-asked-for trips abroad and in India.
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
            {f.label}
          </button>
        ))}
      </div>
      <ul className="tours">
        {shown.map((t) => (
          <li key={t.name} className="tour">
            <button type="button" onClick={() => planTrip(t.option)} aria-label={`Plan a ${t.name} holiday`}>
              <div className="arch tour-arch">
                <Image src={t.photo} alt="" fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 300px" />
              </div>
              <h3>{t.name}</h3>
              <p>{t.route}</p>
              <p className="tour-meta">{t.duration === "Flexible" ? "Your dates, your pace" : `${t.duration}, ${t.stay} hotels`}</p>
              <span className="tour-cta">Plan this trip</span>
            </button>
          </li>
        ))}
      </ul>
      {region === "All" && !showAll && (
        <div className="more">
          <button type="button" className="btn quiet" onClick={() => setShowAll(true)}>Show all {trips.length} holidays</button>
        </div>
      )}
    </>
  );
}
