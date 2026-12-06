// Lets any "Plan this trip" button pre-fill the enquiry form and take the visitor there.
export const PLAN_EVENT = "avila:plan";

export function planTrip(option?: string) {
  window.dispatchEvent(new CustomEvent(PLAN_EVENT, { detail: option }));
}
