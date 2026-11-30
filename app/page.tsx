import type { CSSProperties } from "react";
import Image from "next/image";
import Departures from "@/components/Departures";
import { clients, contact, crew, enquiryOptions, founder, holidayPerks, services, stats, testimonials, trips } from "@/lib/site";

const BOARD = { time: 5, dest: 12, gate: 3, st: 10, big: 10, rows: 5 };
const tiles = (n: number) => Array.from({ length: n }, (_, i) => <span className="t" key={i} />);
const cell = (cls: string, n: number) => <div className={`cell ${cls}`}>{tiles(n)}</div>;
const v = (vars: Record<string, string>) => vars as CSSProperties;

export default function Home() {
  return (
    <>
      <div id="route" aria-hidden="true">
        <svg>
          <path id="trail" fill="none" stroke="rgba(27,26,46,.28)" strokeWidth="2.5" strokeDasharray="2 10" strokeLinecap="round" />
          <path id="glow" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="7" strokeLinecap="round" />
          <path id="flown" fill="none" stroke="var(--red)" strokeWidth="3" strokeLinecap="round" />
          <circle id="origin" r="7" fill="var(--ink)" stroke="#fff" strokeWidth="3" />
        </svg>
        <span id="tag">YOU</span>
        <span id="plane">✈&#xFE0E;</span>
      </div>

      <nav>
        <div className="wrap">
          <a className="logo d" href="#top">avila<span>.</span></a>
          <div className="links">
            <a href="#journeys">Holidays</a>
            <a href="#services">Corporate travel</a>
            <a href="#manifest">Services</a>
            <a href="#crew">About us</a>
            <a href="#final">Contact</a>
          </div>
          <span className="clock">India <b id="clock">--:--</b> IST</span>
          <a className="btn solid" href="#final">Plan my trip</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="sky" aria-hidden="true">
          <span className="pl">✈&#xFE0E;</span>
          <span className="pl two">✈&#xFE0E;</span>
        </div>
        <div className="wrap">
          <div className="now"><i></i>Now boarding, from anywhere in India</div>
          <div className="big" id="big" role="img" aria-label="Now boarding: Avila destinations">{tiles(BOARD.big)}</div>
          <div className="board">
            <div className="bhead" aria-hidden="true">
              <span className="c-time">Time</span><span>Destination</span><span className="c-gate">Gate</span><span>Remarks</span><span></span>
            </div>
            <div id="rows">
              {Array.from({ length: BOARD.rows }, (_, r) => (
                <button className="row" type="button" key={r}>
                  {cell("c-time", BOARD.time)}
                  {cell("c-dest", BOARD.dest)}
                  {cell("c-gate", BOARD.gate)}
                  {cell("c-st", BOARD.st)}
                  <span className="go">Plan →</span>
                </button>
              ))}
            </div>
          </div>
          <div className="under">
            <div>
              <h1>Making the world yours to <em>discover.</em></h1>
              <p>Tap any flight on the board to plan it, or scroll and follow the plane. IATA-accredited, visas handled, a real person on call 24/7.</p>
            </div>
            <div className="ctas">
              <a className="btn light" href="#final">Plan my trip</a>
              <a className="btn" href="#journeys">See journeys</a>
            </div>
          </div>
        </div>
      </header>

      <section className="band" id="journeys">
        <div className="wrap">
          <div className="railhead">
            <div>
              <h2 className="rv">Pick your <em>boarding pass.</em></h2>
              <p>Every journey is a starting point. Change the dates, hotels or pace and we reshape it in 24 hours.</p>
            </div>
            <div className="ctrl">
              <div className="chips" role="group" aria-label="Filter journeys">
                <button type="button" className="chip on" data-region="All" aria-pressed="true">All</button>
                <button type="button" className="chip" data-region="International" aria-pressed="false">International</button>
                <button type="button" className="chip" data-region="Domestic" aria-pressed="false">India</button>
              </div>
              <button id="prev" aria-label="Previous journey">←</button>
              <button id="next" aria-label="Next journey">→</button>
            </div>
          </div>
          <div className="rail" id="rail" tabIndex={0} aria-label="Journeys">
            {trips.map((p) => (
              <a className="pass" href="#final" data-opt={p.option} data-region={p.region} key={p.name}>
                <div className="main">
                  <div className="ph">
                    <Image src={p.photo} alt={`${p.name} holiday`} fill sizes="(max-width: 700px) 70vw, 420px" />
                    <span className="badge">{p.region === "Domestic" ? "India" : "International"}</span>
                  </div>
                  <div className="route"><span className="code">{p.from}</span><i></i><span className="code">{p.to}</span></div>
                  <div className="cities"><span>{p.fromCity}</span><span>{p.toCity}</span></div>
                  <h3>{p.name}</h3>
                  <div className="meta">
                    <div><span>Duration</span>{p.duration}</div>
                    <div><span>Stay</span>{p.stay}</div>
                    <div><span>Route</span>{p.route}</div>
                  </div>
                </div>
                <div className="stub">
                  <div><small>Fare</small><br /><b>On request</b></div>
                  <div className="bars" aria-hidden="true"></div>
                  <small>Plan this →</small>
                </div>
              </a>
            ))}
          </div>
          <p className="note">Not seeing your perfect trip? Every journey is tailor-made, so tell us where and we&apos;ll plan it.</p>
        </div>
      </section>

      <section className="band proof" id="proof">
        <div className="wrap">
          <h2 className="rv">Stamped, <em>certified,</em> on call.</h2>
          <div className="stats">
            {stats.map((st) => (
              <div className="stat" key={st.label}>
                <div className="flip" data-value={st.value} aria-hidden="true">
                  {[...st.value].map((ch, i) => <span className="t" key={i}>{ch}</span>)}
                </div>
                <p><span className="sr">{st.value} </span>{st.label}</p>
              </div>
            ))}
          </div>
          <div className="stamps">
            <div className="stamp" style={v({ "--c": "var(--red)", "--r": "-6deg" })}><b>IATA</b><small>Accredited agency</small></div>
            <div className="stamp round" style={v({ "--c": "var(--ink)", "--r": "8deg" })}><b>Visa</b><small>In-house desk</small></div>
            <div className="stamp" style={v({ "--c": "var(--red)", "--r": "-3deg" })}><b>24 / 7</b><small>Traveller hotline</small></div>
            <div className="stamp round" style={v({ "--c": "var(--ink)", "--r": "5deg" })}><b>1:1</b><small>Your own travel manager</small></div>
          </div>
          <p className="trusted">Trusted by <b>100+ companies</b>, from pharma labs to infrastructure firms</p>
          <div className="logowall" aria-label={`Clients include ${clients.map((c) => c.name).join(", ")}`}>
            {[0, 1].map((r) => {
              const half = Math.ceil(clients.length / 2);
              const row = r === 0 ? clients.slice(0, half) : clients.slice(half);
              return (
                <div className={`lrow${r ? " rev" : ""}`} key={r} aria-hidden="true">
                  {[...row, ...row].map((c, i) => (
                    <span className="logo-tile" key={i}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.logo} alt="" loading="lazy" decoding="async" />
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band" id="services">
        <div className="wrap">
          <h2 className="rv">Two ways to <em>fly</em> with us.</h2>
          <div className="paths">
            <div className="path biz rv">
              <div className="shot"><Image src="/scenes/aircraft.webp" alt="Business jet on the tarmac at dusk" fill sizes="(max-width: 900px) 100vw, 600px" /></div>
              <span className="gate d" aria-hidden="true">B</span>
              <h3>The travel desk your company doesn&apos;t need to hire.</h3>
              <ul>
                <li>A dedicated travel manager for your team</li>
                <li>Corporate fares, GST invoices, monthly reports</li>
                <li>Business visas for audits, conferences and plant visits</li>
                <li>Re-routing at 3 am when a flight is cancelled</li>
              </ul>
              <a className="btn" href="#final" data-opt="Corporate account">Open a corporate account</a>
            </div>
            <div className="path hol rv">
              <div className="shot"><Image src="/scenes/vacation.webp" alt="Green islands in a blue sea" fill sizes="(max-width: 900px) 100vw, 600px" /></div>
              <span className="gate d" aria-hidden="true">H</span>
              <h3>Holidays shaped around you, not a brochure.</h3>
              <ul>
                <li>A day-by-day plan within 24 hours</li>
                {holidayPerks.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <a className="btn" href="#journeys">See journeys</a>
            </div>
          </div>
        </div>
      </section>

      <section className="band manifest" id="manifest">
        <div className="wrap">
          <h2 className="rv">Everything on <em>the manifest.</em></h2>
          <p className="lede">End-to-end travel, from the first visa form to the last airport pickup. One team, one number to call.</p>
          <figure className="banner">
            <Image src="/founder/fira-barcelona.webp" alt="Avila travellers at a trade fair at Fira Barcelona" fill sizes="(max-width: 1240px) 100vw, 1240px" />
            <figcaption><b className="d">Trade fairs, handled.</b> A group trip to Fira Barcelona, flights, visas and hotels arranged by Avila.</figcaption>
          </figure>
          <ul className="tags">
            {services.map((sv, i) => (
              <li className="tag" key={sv} style={v({ "--i": String(i) })}>
                <span className="tag-no d">{String(i + 1).padStart(2, "0")}</span>{sv}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band stories" id="stories">
        <div className="wrap">
          <h2 className="rv">Postcards from <em>our travellers.</em></h2>
          <div className="cards">
            {testimonials.map((t, i) => (
              <figure className="card" key={t.name} style={v({ "--r": ["-3deg", "2deg", "-1.5deg"][i % 3] })}>
                <span className="post d" aria-hidden="true">AVILA<br />AIR MAIL</span>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption><b>{t.name}</b><span>{t.trip}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band crew" id="crew">
        <div className="wrap crew-grid">
          <div className="album" aria-label={`Photos of ${founder.name}`}>
            <div className="portrait"><Image src={founder.photo} alt={founder.name} fill sizes="(max-width: 700px) 80vw, 420px" /></div>
            <figure className="polaroid">
              <div className="pp"><Image src={founder.jetPhoto} alt={`${founder.name} boarding a private jet`} fill sizes="(max-width: 700px) 60vw, 300px" /></div>
              <figcaption>Wheels up</figcaption>
            </figure>
          </div>
          <div className="captain rv">
            <span className="lab d">Captain</span>
            <div className="mono d" aria-hidden="true">LA</div>
            <h2>{founder.name}</h2>
            <p className="role">{founder.role}</p>
            <p>{founder.bio}</p>
            <div className="years"><b className="d">{founder.years}+</b><span>years<br />in travel</span></div>
          </div>
        </div>
        <div className="wrap crewhead">
            <h2 className="rv">The crew behind <em>your journey.</em></h2>
            <p className="lede">A small, senior team. Every booking has a named person behind it, who picks up when you call.</p>
        </div>
        <div className="wrap">
          <ul className="badges">
            {crew.map((c, i) => (
              <li className="crewcard" key={c.name} style={v({ "--i": String(i) })}>
                <div className="pic"><Image src={c.photo} alt={c.name} fill sizes="(max-width: 700px) 45vw, 260px" /></div>
                <div className="who"><b>{c.name}</b><span>{c.role}</span></div>
                <span className="clip" aria-hidden="true"></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band how" id="how">
        <div className="wrap">
          <h2 className="rv">From first call to <em>safe landing.</em></h2>
          <div className="journey" id="journey">
            <div className="stops">
              <div className="stop"><span className="lab">Check-in</span><h3>Tell us the brief</h3><p>A ten-minute call or WhatsApp: where, when, who&apos;s travelling and the budget.</p></div>
              <div className="stop"><span className="lab">Boarding</span><h3>Your plan in 24 hours</h3><p>A costed day-by-day itinerary with fares and hotels, revised until it feels right.</p></div>
              <div className="stop"><span className="lab">Take-off</span><h3>We handle the paperwork</h3><p>Tickets, hotels, insurance and the visa file, prepared and tracked for you.</p></div>
              <div className="stop"><span className="lab">Landing</span><h3>Back-up the whole way</h3><p>One named travel manager on call, day or night, until you&apos;re home.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="band final" id="final">
        <div className="wrap">
          <div>
            <h2><span>Final call</span><br />for your next trip.</h2>
            <p>Tell us the where and when. A travel manager replies within one working hour, {contact.hours}.</p>
            <div className="direct">
              <span>Call <a href={contact.phoneHref}>{contact.phone}</a></span>
              <span>Email <a href={`mailto:${contact.email}`}>{contact.email}</a></span>
            </div>
          </div>
          <form id="enq" noValidate>
            <label>Your name<input id="fn" type="text" autoComplete="name" placeholder="Priya Rao" /></label>
            <label>Phone or WhatsApp<input id="fp" type="tel" autoComplete="tel" placeholder="+91 98480 12345" /></label>
            <label>Where to?<select id="fd">{enquiryOptions.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label>When?<input id="fm" type="month" /></label>
            <label>Travellers
              <select id="ft" defaultValue="2"><option>1</option><option>2</option><option>3–5</option><option>6–10</option><option>Group of 10+</option></select>
            </label>
            <label>Budget per person
              <select id="fb"><option>Not sure yet</option><option>Under ₹50,000</option><option>₹50,000–₹1.5 lakh</option><option>₹1.5–3 lakh</option><option>Above ₹3 lakh</option></select>
            </label>
            <span className="err full" id="ferr" role="alert"></span>
            <button className="btn solid full" type="submit">Send my enquiry</button>
            <div className="ok" id="fok" role="status">Thanks. This is a preview, so enquiries aren&apos;t sent yet. On the live site this goes straight to a travel manager.</div>
          </form>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span><b className="d" style={{ fontSize: 28, color: "var(--ink)" }}>avila<span style={{ color: "var(--red)" }}>.</span></b><br />{contact.company}<br />Serving travellers across India and abroad</span>
          <span>IATA-accredited · Corporate and leisure travel</span>
          <span>Instagram · LinkedIn · Privacy · Terms</span>
        </div>
      </footer>

      <Departures />
    </>
  );
}
