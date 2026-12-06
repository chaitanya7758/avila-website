"use client";

import { planTrip } from "@/lib/plan";

export default function PlanButton({ option, className, children }: { option?: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => planTrip(option)}>
      {children}
    </button>
  );
}
