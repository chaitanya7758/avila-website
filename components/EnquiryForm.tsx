"use client";

import { useEffect, useRef, useState } from "react";
import { enquiryOptions } from "@/lib/site";
import { PLAN_EVENT } from "@/lib/plan";

export default function EnquiryForm() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const destRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // Any "Plan" button on the page lands here, with its destination picked.
  useEffect(() => {
    const onPlan = (e: Event) => {
      const opt = (e as CustomEvent<string | undefined>).detail;
      if (opt && destRef.current && enquiryOptions.includes(opt)) destRef.current.value = opt;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("enquire")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), reduce ? 0 : 600);
    };
    window.addEventListener(PLAN_EVENT, onPlan);
    return () => window.removeEventListener(PLAN_EVENT, onPlan);
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").replace(/[^\d+]/g, "");
    if (!name) return setError("Add your name so we know who to ask for.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Add a phone or WhatsApp number with at least 10 digits.");
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form-done" role="status">
        <h3>Thanks, we have your enquiry.</h3>
        <p>This is a preview, so nothing was sent. On the live site a travel manager will call you back within one working hour.</p>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      <label>Your name<input ref={nameRef} name="name" type="text" autoComplete="name" /></label>
      <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" /></label>
      <label>Where would you like to go?
        <select ref={destRef} name="destination" defaultValue="Somewhere else">
          {enquiryOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <div className="pair">
        <label>When?<input name="month" type="month" /></label>
        <label>Travellers
          <select name="travellers" defaultValue="2">
            <option>1</option><option>2</option><option>3 to 5</option><option>6 to 10</option><option>More than 10</option>
          </select>
        </label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="btn accent" type="submit">Send enquiry</button>
    </form>
  );
}
