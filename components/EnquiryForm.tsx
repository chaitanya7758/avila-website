"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/site";
import { checkEnquiry, defaultInterest, enquiryGroups, enquiryText, interests, travellerOptions, type Enquiry } from "@/lib/enquiry";
import { PLAN_EVENT } from "@/lib/plan";

type Status = "idle" | "sending" | "sent" | "failed";

export default function EnquiryForm({ preset = defaultInterest }: { preset?: string }) {
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const destRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // Any "Plan" button on the page lands here, with its destination picked.
  useEffect(() => {
    const onPlan = (e: Event) => {
      const opt = (e as CustomEvent<string | undefined>).detail;
      if (opt && destRef.current && interests.includes(opt)) destRef.current.value = opt;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("enquire")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reduce ? 0 : 600);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const input = Object.fromEntries(new FormData(e.currentTarget));
    const checked = checkEnquiry(input);
    if (!checked.ok) return setError(checked.error);
    setError("");
    setEnquiry(checked.enquiry);
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...checked.enquiry, website: input.website }),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, we have your enquiry.</h3>
        <p>Someone from Avila will call you back. We are open {contact.hours}.</p>
      </div>
    );
  }

  const mailto = enquiry
    ? `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${enquiry.destination}`)}&body=${encodeURIComponent(enquiryText(enquiry))}`
    : `mailto:${contact.email}`;

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <label>Your name<input ref={nameRef} name="name" type="text" autoComplete="name" maxLength={100} /></label>
      <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} /></label>
      <label>What can we plan for you?
        <select ref={destRef} name="destination" defaultValue={preset}>
          <option value={defaultInterest}>Somewhere else, or not sure yet</option>
          {enquiryGroups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      <div className="pair">
        <label>When?<input name="month" type="month" /></label>
        <label>Travellers
          <select name="travellers" defaultValue="2">
            {travellerOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="hp" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      {status === "failed" && (
        <p className="form-error" role="alert">
          Sorry, your enquiry didn&apos;t go through. Please <a href={mailto}>email it to us</a> or call <a href={contact.phoneHref}>{contact.phone}</a>.
        </p>
      )}
      <button className="btn gold" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
    </form>
  );
}
