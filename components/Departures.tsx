"use client";

// Runs the page's motion: the split-flap board, the IST clock, the journeys rail,
// reveal-on-scroll, the enquiry form check, and the plane that flies the page.
// All markup is rendered on the server in app/page.tsx; this only wires it up.

import { useEffect } from "react";
import { boardDestinations as dests, enquiryOptions } from "@/lib/site";

const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:";
const BIG = 10;

export default function Departures() {
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
    };
    const on = <K extends keyof WindowEventMap>(t: Window | Document | HTMLElement, ev: K | string, fn: EventListener, opts?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opts);
      cleanups.push(() => t.removeEventListener(ev, fn, opts));
    };
    const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sel = $<HTMLSelectElement>("fd");

    const istNow = () => new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const hhmm = (d: Date) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");

    // --- Split-flap board
    function flipTo(el: Element, txt: string) {
      const ts = [...el.children].filter((c): c is HTMLElement => c.classList.contains("t"));
      txt = txt.toUpperCase().padEnd(ts.length).slice(0, ts.length);
      ts.forEach((s, i) => {
        const target = txt[i];
        if (s.dataset.c === target) return;
        s.dataset.c = target;
        const show = (c: string) => { s.textContent = c === " " ? " " : c; };
        if (reduce) { show(target); return; }
        let k = 3 + ((Math.random() * 5) | 0);
        const step = () => {
          s.classList.remove("f"); void s.offsetWidth; s.classList.add("f");
          if (k-- <= 0) { show(target); return; }
          show(CH[(Math.random() * CH.length) | 0]);
          later(step, 60);
        };
        later(step, i * 30);
      });
    }

    function choose(opt?: string) {
      if (opt && enquiryOptions.includes(opt)) sel.value = opt;
      $("final").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      later(() => $("fn").focus({ preventScroll: true }), reduce ? 0 : 700);
    }

    const big = $("big");
    const rowsEl = $("rows");
    let offset = 0;
    function renderBoard() {
      const base = istNow();
      base.setMinutes(Math.ceil(base.getMinutes() / 5) * 5, 0, 0);
      [...rowsEl.children].forEach((row, r) => {
        const d = dests[(offset + r) % dests.length];
        const t = new Date(base.getTime() + (r * 25 + 10) * 60000);
        const c = row.children;
        flipTo(c[0], hhmm(t)); flipTo(c[1], d[0]); flipTo(c[2], d[1]); flipTo(c[3], d[2]);
        c[3].className = "cell c-st" + (d[2] === "Boarding" ? " st-boarding" : d[2] === "Final call" ? " st-final" : "");
        (row as HTMLElement).dataset.opt = d[3];
        row.setAttribute("aria-label", "Plan a trip to " + d[0].toLowerCase() + ", " + d[3]);
      });
      const lead = dests[offset % dests.length][0];
      flipTo(big, lead.length > BIG ? lead.split(" ")[0] : lead);
      big.setAttribute("aria-label", "Now boarding: " + lead.toLowerCase());
      offset = (offset + 1) % dests.length;
    }
    renderBoard();
    if (!reduce) { const id = setInterval(renderBoard, 4200); cleanups.push(() => clearInterval(id)); }
    on(rowsEl, "click", (e) => {
      const row = (e.target as Element).closest<HTMLElement>(".row");
      if (row) choose(row.dataset.opt);
    });

    // --- Clock
    const clock = $("clock");
    const tick = () => { clock.textContent = hhmm(istNow()); };
    tick();
    { const id = setInterval(tick, 15000); cleanups.push(() => clearInterval(id)); }

    // --- Journeys rail and "plan this" links
    const rail = $("rail");
    on(document, "click", (e) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-opt]");
      if (a && !a.classList.contains("row")) { e.preventDefault(); choose(a.dataset.opt); }
    });
    const move = (dir: number) => rail.scrollBy({ left: dir * Math.min(560, rail.clientWidth * 0.9), behavior: reduce ? "auto" : "smooth" });
    on($("prev"), "click", () => move(-1));
    on($("next"), "click", () => move(1));
    on(rail, "keydown", (e) => {
      const k = (e as KeyboardEvent).key;
      if (k === "ArrowRight") { e.preventDefault(); move(1); }
      if (k === "ArrowLeft") { e.preventDefault(); move(-1); }
    });

    // --- Journey filter (All / International / India)
    const chips = [...document.querySelectorAll<HTMLButtonElement>(".chip")];
    chips.forEach((chip) => on(chip, "click", () => {
      const region = chip.dataset.region;
      chips.forEach((c) => { const onNow = c === chip; c.classList.toggle("on", onNow); c.setAttribute("aria-pressed", String(onNow)); });
      rail.querySelectorAll<HTMLElement>(".pass").forEach((p) => p.classList.toggle("gone", region !== "All" && p.dataset.region !== region));
      rail.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
    }));

    // --- Stats flip to their numbers when they come into view
    const statIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      statIO.unobserve(el);
      if (reduce) return;
      [...el.children].forEach((t) => { (t as HTMLElement).dataset.c = ""; });
      flipTo(el, el.dataset.value || "");
    }), { threshold: 0.6 });
    document.querySelectorAll(".stat .flip").forEach((el) => statIO.observe(el));
    cleanups.push(() => statIO.disconnect());

    // --- Reveal on scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.25 });
    document.querySelectorAll<HTMLElement>(".stamp").forEach((el, i) => { el.style.animationDelay = i * 0.18 + "s"; });
    document.querySelectorAll(".rv, .stamp, .manifest").forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    // --- Enquiry form (preview: validates only, nothing is sent yet)
    const form = $<HTMLFormElement>("enq"), err = $("ferr"), ok = $("fok");
    on(form, "input", () => { err.textContent = ""; });
    on(form, "submit", (e) => {
      e.preventDefault();
      const name = $<HTMLInputElement>("fn").value.trim();
      const phone = $<HTMLInputElement>("fp").value.replace(/[^\d+]/g, "");
      if (!name) { err.textContent = "Add your name so we know who to call."; return; }
      if (phone.replace(/\D/g, "").length < 10) { err.textContent = "Add a phone number with at least 10 digits."; return; }
      ok.style.display = "block";
    });

    // --- The plane that flies the page
    const route = $("route");
    const trail = document.getElementById("trail") as unknown as SVGPathElement;
    const glow = document.getElementById("glow") as unknown as SVGPathElement;
    const flown = document.getElementById("flown") as unknown as SVGPathElement;
    const origin = document.getElementById("origin") as unknown as SVGCircleElement;
    const plane = $("plane"), tag = $("tag"), finalSec = $("final");
    let len = 0;
    let samples: [number, number][] = [];
    const docTop = (el: Element) => el.getBoundingClientRect().top + scrollY;

    function buildRoute() {
      route.style.height = "0px";
      const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight;
      route.style.height = H + "px";
      const wrapW = Math.min(1240, W - 2 * Math.max(16, W * 0.05));
      const gx = Math.max(10, (W - wrapW) / 4);
      const L = gx, R = W - gx;
      let x = L;
      let y = $("top").getBoundingClientRect().bottom + scrollY - 46;
      origin.setAttribute("cx", String(x)); origin.setAttribute("cy", String(y));
      tag.style.transform = "translate(" + (x + 14) + "px," + (y - 10) + "px)";
      let d = "M" + x + " " + y;
      ["journeys", "proof", "services", "manifest", "stories", "crew", "how", "final"].forEach((id, i) => {
        const y0 = docTop($(id));
        const nx = i % 2 === 0 ? R : L;
        d += " L" + x + " " + (y0 + 6) + " C" + x + " " + (y0 + 34) + " " + nx + " " + (y0 + 18) + " " + nx + " " + (y0 + 46);
        x = nx; y = y0 + 46;
      });
      const f = form.getBoundingClientRect();
      const fx = f.right + scrollX - 40, fy = f.top + scrollY - 2;
      d += " L" + x + " " + (fy - 90) + " C" + x + " " + (fy - 30) + " " + fx + " " + (fy - 50) + " " + fx + " " + fy;
      [trail, glow, flown].forEach((p) => p.setAttribute("d", d));
      len = flown.getTotalLength();
      samples = [];
      for (let l = 0; l <= len; l += 6) samples.push([l, flown.getPointAtLength(l).y]);
      samples.push([len, flown.getPointAtLength(len).y]);
      flown.style.strokeDasharray = glow.style.strokeDasharray = String(len);
      fly();
    }
    function fly() {
      if (!len) return;
      const target = scrollY + innerHeight * 0.62;
      let lo = 0, hi = samples.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (samples[m][1] < target) lo = m + 1; else hi = m; }
      const at = Math.max(2, samples[lo][0]);
      flown.style.strokeDashoffset = glow.style.strokeDashoffset = String(len - at);
      const p = flown.getPointAtLength(at), q = flown.getPointAtLength(at - 2);
      const ang = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI;
      plane.style.transform = "translate(" + (p.x - 16) + "px," + (p.y - 18) + "px) rotate(" + ang + "deg)";
      finalSec.classList.toggle("landed", at >= len - 3);
    }
    let alive = true;
    const ro = new ResizeObserver(() => requestAnimationFrame(() => alive && buildRoute()));
    ro.observe(document.body);
    cleanups.push(() => ro.disconnect());
    document.fonts?.ready.then(() => alive && buildRoute());
    on(window, "load", buildRoute);
    on(window, "scroll", () => requestAnimationFrame(fly), { passive: true });

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
