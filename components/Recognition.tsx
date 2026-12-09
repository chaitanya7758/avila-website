import Image from "next/image";
import { award, credentials } from "@/lib/site";

// The award, told with one photograph: Laxmi with the FTCCI trophy, in the site's arch frame,
// annotated by hand (Kalam, as on the postcards) and sealed with a gold award medallion.
export default function Recognition() {
  return (
    <section className="section night award" id="awards" aria-labelledby="awards-title">
      <div className="wrap award-grid">
        <figure className="award-media">
          <div className="arch-frame" aria-hidden="true" />
          <div className="arch award-arch">
            <Image src={award.photo} alt={award.alt} fill sizes="(max-width: 900px) 80vw, 420px" />
          </div>

          <figcaption className="award-note">Laxmi Angara,<br />receiving the award</figcaption>
          <svg className="award-arrow" viewBox="0 0 400 500" aria-hidden="true">
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path className="halo" d="M338 34 C 350 92, 334 150, 290 192 M290 192 l 14 -5 M290 192 l 5 -14" />
              <path d="M338 34 C 350 92, 334 150, 290 192 M290 192 l 14 -5 M290 192 l 5 -14" />
            </g>
          </svg>

          <svg className="award-seal" viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <path id="seal-ring" d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
              <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F1DDAA" /><stop offset=".5" stopColor="#C9A45C" /><stop offset="1" stopColor="#A9843E" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r="76" fill="url(#seal-gold)" />
            <circle cx="80" cy="80" r="69" fill="none" stroke="#0A1A3F" strokeOpacity=".35" strokeWidth="1" />
            <circle cx="80" cy="80" r="44" fill="none" stroke="#0A1A3F" strokeOpacity=".35" strokeWidth="1" />
            <text fill="#0A1A3F" fontSize="12.5" letterSpacing="3.2" fontWeight="600"><textPath href="#seal-ring">FTCCI EXCELLENCE AWARD · TOURISM ·</textPath></text>
            <text x="80" y="78" textAnchor="middle" fill="#0A1A3F" fontSize="11" letterSpacing="2">WINNER</text>
            <text x="80" y="100" textAnchor="middle" fill="#0A1A3F" fontSize="24" fontFamily="var(--ff-head), Georgia, serif">2026</text>
          </svg>
        </figure>

        <div className="award-copy">
          <p className="award-kicker">Award winner 2026</p>
          <h2 id="awards-title">Honoured for excellence in tourism</h2>
          <p className="award-lede">{award.summary}</p>
          <p className="award-meta">{award.category}<span>Presented {award.date}</span></p>

          <ul className="award-creds" aria-label="Accreditations">
            {credentials.map((c) => (
              <li key={c.name}><b>{c.name}</b><span>{c.note}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
