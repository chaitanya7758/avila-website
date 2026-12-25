"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AnimatedLogo from "@/components/AnimatedLogo";
import PlanButton from "@/components/PlanButton";
import { contact, menu } from "@/lib/site";

// Transparent over the hero, then frosted glass once the page scrolls.
// Below 980px the links move into a menu that opens under the bar.
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <nav ref={navRef} className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`} aria-label="Main">
      <div className="wrap nav-row">
        <Link className="brand" href="/#top" aria-label="Avila International, home" onClick={() => setOpen(false)}>
          <AnimatedLogo size={scrolled ? 92 : 124} />
          <span className="brand-name">Avila<small>International</small></span>
        </Link>
        <div className="nav-links">
          {menu.map((m) => <Link key={m.href} href={m.href}>{m.label}</Link>)}
        </div>
        <a className="nav-phone" href={contact.phoneHref}>{contact.phone}</a>
        <span className="nav-plan" onClick={() => setOpen(false)}><PlanButton className="btn night small">Plan a trip</PlanButton></span>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="mobile-menu" id="mobile-menu" hidden={!open}>
        <div className="wrap">
          {menu.map((m) => <Link key={m.href} href={m.href} onClick={() => setOpen(false)}>{m.label}</Link>)}
          <a className="mobile-phone" href={contact.phoneHref}>Call {contact.phone}</a>
        </div>
      </div>
    </nav>
  );
}
