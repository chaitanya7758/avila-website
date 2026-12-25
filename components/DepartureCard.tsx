import Image from "next/image";
import Link from "next/link";
import { durationOf, type Departure } from "@/lib/departures";

export default function DepartureCard({ d }: { d: Departure }) {
  return (
    <li className="tour">
      <Link href={`/group-departures/${d.slug}`}>
        <div className="arch tour-arch">
          <Image src={d.photo} alt="" fill sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 280px" style={{ objectPosition: d.position }} />
        </div>
        <h3>{d.name}</h3>
        <p className="tour-meta">{durationOf(d)}</p>
        <p>{d.route.map((r) => r.place).join(", ")}</p>
        <span className="tour-cta">See the itinerary</span>
      </Link>
    </li>
  );
}
