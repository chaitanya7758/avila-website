import type { Metadata, Viewport } from "next";
import { Kalam, Mukta, Rozha_One } from "next/font/google";
import "./globals.css";

// All three faces come from Indian type designers.
// Rozha One (Indian Type Foundry): high-contrast display serif for headlines.
const rozha = Rozha_One({ subsets: ["latin"], weight: "400", variable: "--ff-head" });
// Mukta (Ek Type, Mumbai): warm humanist sans for reading.
const mukta = Mukta({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--ff-body" });
// Kalam (Indian Type Foundry): handwriting, used only on the postcards.
const kalam = Kalam({ subsets: ["latin"], weight: ["400", "700"], variable: "--ff-hand" });

// While this is a review preview, keep search engines out.
// Set NEXT_PUBLIC_ALLOW_INDEXING=true on the production deployment to open it up.
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  title: "Avila Tours & Travels | Holidays, corporate travel and visas",
  description:
    "IATA-accredited travel company. Tailor-made holidays, corporate travel management and an in-house visa desk, with a real person on call 24/7.",
  icons: { icon: "/brand/avila-mark.webp", apple: "/brand/avila-mark.webp" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1A2550" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${rozha.variable} ${mukta.variable} ${kalam.variable}`}>
      <body>{children}</body>
    </html>
  );
}
