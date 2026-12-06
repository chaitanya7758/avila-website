import Image from "next/image";
import Hero from "@/components/Hero";
import Tours from "@/components/Tours";
import EnquiryForm from "@/components/EnquiryForm";
import PlanButton from "@/components/PlanButton";
import Reveal from "@/components/Reveal";
import { clients, contact, founder, holidayPerks, services, testimonials } from "@/lib/site";

// A short, recognisable selection for the "trusted by" strip.
const featuredClients = ["AVEVA", "Aparna", "Meghmani Organics", "Alkali Metals", "FTCCI", "Ocimum Labs", "Malladi", "Centre for Good Governance", "Sainor Laboratories", "Tyche Industries", "Auro Infra", "Credo Life Sciences"]
  .map((n) => clients.find((c) => c.name === n))
  .filter((c): c is (typeof clients)[number] => Boolean(c));

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <nav className="nav" aria-label="Main">
        <div className="wrap nav-row">
          <a className="logo" href="#top" aria-label="Avila Tours and Travels, home">Avila</a>
          <div className="nav-links">
            <a href="#holidays">Holidays</a>
            <a href="#corporate">Corporate travel</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <a className="nav-phone" href={contact.phoneHref}>{contact.phone}</a>
          <PlanButton className="btn night small">Plan a trip</PlanButton>
        </div>
      </nav>

      <main id="main">
        <Hero />

        <section className="clients" aria-label="Clients">
          <div className="wrap">
            <p>Trusted by more than 100 companies and families, from pharma labs to infrastructure firms.</p>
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

        <section className="section" id="holidays">
          <div className="wrap">
            <Reveal className="section-head">
              <h2>Holidays we plan most often</h2>
              <p>Each one is a starting point. Tell us your dates, budget and pace, and we shape the plan around you within 24 hours.</p>
            </Reveal>
            <Tours />
            <p className="aside">Thinking of somewhere else? <PlanButton className="link">Tell us where</PlanButton> and we&apos;ll plan it.</p>
          </div>
        </section>

        <section className="section night" id="corporate">
          <div className="wrap ways">
            <article className="way">
              <div className="way-photo"><Image src="/scenes/aircraft.webp" alt="Business jet on the tarmac at dusk" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
              <h2>Corporate travel</h2>
              <p>The travel desk your company doesn&apos;t need to hire.</p>
              <ul>
                <li>A dedicated travel manager for your team</li>
                <li>Corporate fares, GST invoices and monthly reports</li>
                <li>Business visas for audits, conferences and plant visits</li>
                <li>Re-routing at 3 am when a flight is cancelled</li>
              </ul>
              <PlanButton className="btn gold" option="Corporate account">Open a corporate account</PlanButton>
            </article>
            <article className="way">
              <div className="way-photo"><Image src="/scenes/vacation.webp" alt="Green islands in a blue sea" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
              <h2>Holidays</h2>
              <p>Shaped around you, not a brochure.</p>
              <ul>
                {holidayPerks.slice(0, 4).map((h) => <li key={h}>{h}</li>)}
              </ul>
              <a className="btn ghost" href="#holidays">See holidays</a>
            </article>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap services">
            <Reveal className="section-head">
              <h2>Everything else, handled</h2>
              <p>From the first visa form to the last airport pickup. One team, one number to call.</p>
            </Reveal>
            <ul className="service-list">
              {services.map((s) => <li key={s}>{s}</li>)}
            </ul>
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
            <Reveal className="founder-copy">
              <h2>A name families and companies have trusted for 23 years</h2>
              <p>{founder.bio}</p>
              <p className="sign"><b>{founder.name}</b>{founder.role}</p>
            </Reveal>
          </div>
          <div className="wrap">
            <ul className="reviews">
              {testimonials.map((t) => (
                <li key={t.name}>
                  <figure>
                    <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption><b>{t.name}</b>, {t.trip}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section enquire" id="enquire">
          <div className="wrap enquire-grid">
            <div>
              <h2>Plan your next trip</h2>
              <ol className="steps">
                <li><b>Tell us the brief.</b> Where, when, who&apos;s travelling and the budget.</li>
                <li><b>Get a plan within 24 hours.</b> A costed day-by-day itinerary, revised until it feels right.</li>
                <li><b>Travel with back-up.</b> One named travel manager, on call until you&apos;re home.</li>
              </ol>
              <div className="direct">
                <a href={contact.phoneHref}>{contact.phone}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <span>Open {contact.hours}</span>
              </div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <div>
            <span className="logo">Avila</span>
            <p>{contact.company}<br />IATA-accredited. Serving travellers across India and abroad.</p>
          </div>
          <div className="footer-links">
            <a href="#holidays">Holidays</a>
            <a href="#corporate">Corporate travel</a>
            <a href="#services">Services</a>
            <a href="#enquire">Contact</a>
          </div>
        </div>
      </footer>
    </>
  );
}
