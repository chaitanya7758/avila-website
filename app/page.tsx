import Image from "next/image";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Tours from "@/components/Tours";
import Postcards from "@/components/Postcards";
import EnquiryForm from "@/components/EnquiryForm";
import PlanButton from "@/components/PlanButton";
import Recognition from "@/components/Recognition";
import AnimatedLogo from "@/components/AnimatedLogo";
import { clients, contact, crew, divisions, founder, services, stats, whyAvila } from "@/lib/site";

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

        <Recognition />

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
              <ul className="crew" aria-label="The Avila team">
                {crew.slice(0, 6).map((c) => (
                  <li key={c.name}>
                    <Image src={c.photo} alt="" width={56} height={56} />
                    <span><b>{c.name}</b>{c.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap">
            <Postcards />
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
          <div className="footer-brand">
            <AnimatedLogo size={150} delay={0} />
            <div>
              <p className="footer-name">Avila International</p>
              <p className="footer-tag">Delivering seamless travel. Building lasting partnerships.</p>
              <p>{contact.company}. Serving travellers across India and abroad.</p>
            </div>
          </div>
          <div className="footer-cols">
            <div className="footer-links">
              <a href="#awards">Awards</a>
              <a href="#holidays">Holidays</a>
              <a href="#expertise">Expertise</a>
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#enquire">Contact</a>
            </div>
            <div className="footer-contact">
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <span>IATA accredited · Amadeus · ETOA member 2026 · FTCCI Excellence Award 2026</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
