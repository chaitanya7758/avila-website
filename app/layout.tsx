import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--ff-head" });
// Big Shoulders has an optical-size axis, so large signage renders in its Display cut automatically.
const shoulders = Big_Shoulders({ subsets: ["latin"], axes: ["opsz"], variable: "--ff-sign" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ff-body" });

// While this is a review preview, keep search engines out.
// Set NEXT_PUBLIC_ALLOW_INDEXING=true on the production deployment to open it up.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  title: "Avila Tours & Travels | Holidays, corporate travel and visas from Hyderabad",
  description:
    "IATA-accredited travel company in Hyderabad. Tailor-made holidays, corporate travel management and an in-house visa desk, with a real person on call 24/7.",
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#CF3B26" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${shoulders.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
