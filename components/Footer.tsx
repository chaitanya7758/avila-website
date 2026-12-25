import Link from "next/link";
import AnimatedLogo from "@/components/AnimatedLogo";
import { contact, menu } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div className="footer-brand">
          <AnimatedLogo size={150} delay={0} />
          <div>
            <p className="footer-name">Avila International</p>
            <p className="footer-tag">Delivering seamless travel. Building lasting partnerships.</p>
            <p>{contact.company} Serving travellers across India and internationally.</p>
          </div>
        </div>
        <div className="footer-cols">
          <div className="footer-links">
            {menu.map((m) => <Link key={m.href} href={m.href}>{m.label}</Link>)}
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
  );
}
