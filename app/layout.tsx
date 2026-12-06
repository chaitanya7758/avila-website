import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--ff-head" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--ff-body" });

// While this is a review preview, keep search engines out.
// Set NEXT_PUBLIC_ALLOW_INDEXING=true on the production deployment to open it up.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  title: "Avila Tours & Travels | Holidays, corporate travel and visas",
  description:
    "IATA-accredited travel company. Tailor-made holidays, corporate travel management and an in-house visa desk, with a real person on call 24/7.",
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1A2550" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${gloock.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
