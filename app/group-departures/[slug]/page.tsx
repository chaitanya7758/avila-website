import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import PlanButton from "@/components/PlanButton";
import { departureOption, departures, durationOf } from "@/lib/departures";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => departures.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = departures.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: `${d.name}, ${durationOf(d)} group tour | Avila International`, description: d.summary };
}

export default async function DeparturePage({ params }: Props) {
  const { slug } = await params;
  const d = departures.find((x) => x.slug === slug);
  if (!d) notFound();
  const option = departureOption(d);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <header className="page-head night" id="top">
          <div className="wrap dep-head">
            <div>
              <Link className="back" href="/group-departures">All group departures</Link>
              <h1>{d.name}</h1>
              <p>{d.summary}</p>
              <dl className="facts">
                <div><dt>Duration</dt><dd>{durationOf(d)}</dd></div>
                <div><dt>Group size</dt><dd>Up to {d.groupSize}</dd></div>
                <div><dt>Hotels</dt><dd>4-star</dd></div>
              </dl>
              <div className="hero-ctas">
                <PlanButton className="btn gold" option={option}>Ask for dates and price</PlanButton>
                {d.pdf && <a className="btn ghost" href={d.pdf} target="_blank" rel="noopener">Itinerary PDF</a>}
              </div>
            </div>
            <div className="dep-photo">
              <div className="arch-frame" aria-hidden="true" />
              <div className="arch hero-arch">
                <Image src={d.photo} alt={d.alt} fill priority sizes="(max-width: 900px) 80vw, 380px" style={{ objectPosition: d.position }} />
              </div>
            </div>
          </div>
        </header>

        <section className="section">
          <div className="wrap dep-body">
            <div>
              <h2>Day by day</h2>
              <ol className="days">
                {d.days.map((x, i) => (
                  <li key={i}>
                    <span className="day-no">Day {i + 1}</span>
                    <div>
                      <h3>{x.title}</h3>
                      <p>{x.text}</p>
                      {x.stay && <p className="day-stay">Night in {x.stay}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <aside className="dep-side">
              <h2>What&apos;s included</h2>
              <ul>
                <li>{d.flights}</li>
                <li>4-star hotels for all {d.nights} nights</li>
                <li>{d.meals}</li>
                <li>Air-conditioned coach and the sightseeing in the itinerary</li>
                <li>Tour manager, with driver and tour manager tips covered</li>
                <li>{d.visa}</li>
              </ul>
              <h2>Highlights</h2>
              <ul>{d.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <p className="dep-note">Hotels, flights and the order of sightseeing can change with the departure. We confirm everything in writing before you book. If you join the group abroad, the visa and airport transfers are not included.</p>
            </aside>
          </div>
        </section>

        <Enquire title="Ask for dates and price" preset={option} />
      </main>
      <Footer />
    </>
  );
}
