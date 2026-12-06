"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
        <a className="brand" href="#top" aria-label="Avila Tours and Travels, home">
          <Image src="/brand/avila-mark.webp" alt="" width={74} height={50} priority />
          <span className="brand-name">Avila<small>Tours &amp; Travels</small></span>
        </a>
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
  );
}
