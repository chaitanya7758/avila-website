import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Tours from "@/components/Tours";
import Postcards from "@/components/Postcards";
import DepartureCard from "@/components/DepartureCard";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import PlanButton from "@/components/PlanButton";
import Recognition from "@/components/Recognition";
import { departures, featuredDepartures } from "@/lib/departures";
import { clients, divisions, founder, services, stats, whyAvila } from "@/lib/site";

// A short, recognisable selection for the "trusted by" strip.
const featuredClients = ["AVEVA", "Aparna", "Meghmani Organics", "Alkali Metals", "FTCCI", "Ocimum Labs", "Malladi", "Centre for Good Governance", "Sainor Laboratories", "Tyche Industries", "Auro Infra", "Credo Life Sciences"]
  .map((n) => clients.find((c) => c.name === n))
  .filter((c): c is (typeof clients)[number] => Boolean(c));

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />

      <main id="main">
        <Hero />

        <section className="clients" aria-label="Clients">
          <div className="wrap">
            <ul className="stats">
              {stats.map((st) => <li key={st.label}><b>{st.value}</b><span>{st.label}</span></li>)}
            </ul>
            <p>Trusted by companies and families across India, from pharma labs to infrastructure firms.</p>
          </div>
          <div className="marquee" aria-label={`Clients include ${featuredClients.map((c) => c.name).join(", ")}`}>
            <ul aria-hidden="true">
              {[...featuredClients, ...featuredClients].map((c, i) => (
                <li key={i}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt="" loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section sand" id="group-departures">
          <div className="wrap">
            <div className="section-head">
              <h2>Group departures</h2>
              <p>Fixed routes with a tour manager, 4-star hotels, meals and visas arranged. Read the full itinerary, then ask us for dates and price.</p>
            </div>
            <ul className="tours">{featuredDepartures.map((d) => <DepartureCard key={d.slug} d={d} />)}</ul>
            <div className="more"><Link className="btn outline" href="/group-departures">See all {departures.length} group tours</Link></div>
          </div>
        </section>

        <section className="section" id="holidays">
          <div className="wrap">
            <div className="section-head">
              <h2>Holidays we plan most often</h2>
              <p>Each one is a starting point. Tell us your dates, budget and pace, and we shape the plan around you within 24 hours.</p>
            </div>
            <Tours />
            <p className="aside">Thinking of somewhere else? <PlanButton className="link">Tell us where</PlanButton> and we&apos;ll plan it.</p>
          </div>
        </section>

        <Recognition />

        <section className="section" id="services">
          <div className="wrap services">
            <div className="section-head">
              <h2>Everything else, handled</h2>
              <p>Sixteen services under one roof. From the first visa form to the last airport pickup: one team, one number to call.</p>
            </div>
            <ul className="service-list">
              {services.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <ul className="why">
              {whyAvila.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}
            </ul>
          </div>
        </section>

        <section className="section night" id="expertise">
          <div className="wrap">
            <div className="section-head">
              <h2>Four specialised divisions</h2>
              <p>Each built around how our clients actually travel: companies, executives, institutions and families.</p>
            </div>
            <div className="divisions" id="corporate">
              {divisions.map((d) => (
                <article className="division" key={d.name}>
                  <div className="division-photo"><Image src={d.photo} alt={d.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 280px" /></div>
                  <div className="division-body">
                    <h3>{d.name}</h3>
                    <p>{d.line}</p>
                    <ul>{d.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    <PlanButton className="division-cta" option={d.cta}>Enquire</PlanButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section sand" id="about">
          <div className="wrap founder">
            <div className="founder-media">
              <div className="arch-frame" aria-hidden="true" />
              <div className="arch founder-arch">
                <Image src={founder.photo} alt={founder.name} fill sizes="(max-width: 900px) 80vw, 420px" />
              </div>
            </div>
            <div className="founder-copy">
              <h2>A name families and companies have trusted for over 25 years</h2>
              <p>{founder.bio}</p>
              <p className="sign"><b>{founder.name}</b>{founder.role}</p>
            </div>
          </div>
          <div className="wrap">
            <Postcards />
          </div>
        </section>

        <Enquire />
      </main>

      <Footer />
    </>
  );
}
