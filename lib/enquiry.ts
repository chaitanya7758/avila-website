import { departures, departureOption } from "@/lib/departures";
import { trips } from "@/lib/site";

// Everything a visitor can enquire about. The team sees the chosen line in the email subject.
export const enquiryGroups: { label: string; options: string[] }[] = [
  { label: "Holidays", options: [...new Set(trips.map((t) => t.option)), "Tailor-made luxury holiday"] },
  { label: "Group tours", options: ["Any group tour", ...departures.map(departureOption)] },
  { label: "For companies", options: ["Corporate travel account", "MICE and events", "Trade fairs and exhibitions"] },
];

export const defaultInterest = "Somewhere else";
export const travellerOptions = ["1", "2", "3 to 5", "6 to 10", "More than 10"];

export const interests = [defaultInterest, ...enquiryGroups.flatMap((g) => g.options)];

export type Enquiry = { name: string; phone: string; destination: string; month: string; travellers: string };

const line = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "");

// Used by the form for quick feedback and by the server, which never trusts the form.
export function checkEnquiry(input: Record<string, unknown>): { ok: true; enquiry: Enquiry } | { ok: false; error: string } {
  const name = line(input.name, 100);
  const phone = line(input.phone, 30);
  const destination = line(input.destination, 100);
  const month = line(input.month, 20);
  const travellers = line(input.travellers, 20);
  if (!name) return { ok: false, error: "Add your name so we know who to ask for." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "Add a phone or WhatsApp number with at least 10 digits." };
  return {
    ok: true,
    enquiry: {
      name,
      phone,
      destination: interests.includes(destination) ? destination : defaultInterest,
      month,
      travellers: travellerOptions.includes(travellers) ? travellers : "",
    },
  };
}

export function enquiryText(e: Enquiry) {
  return [
    `Name: ${e.name}`,
    `Phone or WhatsApp: ${e.phone}`,
    `Interested in: ${e.destination}`,
    `When: ${e.month || "Not given"}`,
    `Travellers: ${e.travellers || "Not given"}`,
  ].join("\n");
}
