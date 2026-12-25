import type { Metadata } from "next";
import DepartureCard from "@/components/DepartureCard";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { departures, type DepartureRegion } from "@/lib/departures";

export const metadata: Metadata = {
  title: "Group departures to Europe, Australia and New Zealand | Avila International",
  description: "Fixed-route group tours with a tour manager, 4-star hotels, meals and visas arranged. See the day-by-day itineraries and ask for dates and price.",
};

const regions: DepartureRegion[] = ["Europe", "Australia & New Zealand"];

export default function GroupDepartures() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <header className="page-head night" id="top">
          <div className="wrap">
            <h1>Group departures</h1>
            <p>Travel by coach with a group and a tour manager who handles the day. Hotels, meals, sightseeing and visas are arranged before you leave.</p>
          </div>
        </header>
        {regions.map((region) => (
          <section className="section region" key={region}>
            <div className="wrap">
              <h2>{region}</h2>
              <ul className="tours">
                {departures.filter((d) => d.region === region).map((d) => <DepartureCard key={d.slug} d={d} />)}
              </ul>
            </div>
          </section>
        ))}
        <Enquire title="Ask for dates and price" preset="Any group tour" />
      </main>
      <Footer />
    </>
  );
}
