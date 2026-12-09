"use client";

import { useEffect, useState } from "react";
import AnimatedLogo from "@/components/AnimatedLogo";
import PlanButton from "@/components/PlanButton";
import { contact } from "@/lib/site";

// Transparent over the hero, then frosted glass once the page scrolls.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`} aria-label="Main">
      <div className="wrap nav-row">
        <a className="brand" href="#top" aria-label="Avila International, home">
          <AnimatedLogo size={scrolled ? 92 : 124} />
          <span className="brand-name">Avila<small>International</small></span>
        </a>
        <div className="nav-links">
          <a href="#holidays">Holidays</a>
          <a href="#awards">Awards</a>
          <a href="#expertise">Expertise</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>
        <a className="nav-phone" href={contact.phoneHref}>{contact.phone}</a>
        <PlanButton className="btn night small">Plan a trip</PlanButton>
      </div>
    </nav>
  );
}
