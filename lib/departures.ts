// Group departures: fixed-route tours with a tour manager.
// Taken from the itineraries supplied in December 2026. Prices and dates are left out on purpose:
// visitors ask for them. To offer a brochure, put the PDF in public/itineraries/ and set `pdf`.

export type DepartureRegion = "Europe" | "Australia & New Zealand";
export type Day = { title: string; stay?: string; text: string };

export type Departure = {
  slug: string;
  name: string;
  region: DepartureRegion;
  nights: number;
  groupSize: number;
  photo: string;
  alt: string;
  position?: string; // object-position for the arch crop
  summary: string;
  route: { place: string; nights: number }[];
  highlights: string[];
  flights: string;
  meals: string;
  visa: string;
  days: Day[];
  pdf?: string;
};

export const departureOption = (d: Pick<Departure, "name">) => `Group tour: ${d.name}`;
export const durationOf = (d: Pick<Departure, "nights">) => `${d.nights} nights / ${d.nights + 1} days`;

const day = (title: string, stay: string | undefined, text: string): Day => ({ title, stay, text });

// Days shared by several of the European tours.
const parisArrival = day("Arrive in Paris", "Paris", "Airport welcome and transfer to your hotel. The evening is free to settle in.");
const parisCity = day("Eiffel Tower and a Seine cruise", "Paris", "City tour past the Champs-Élysées, Arc de Triomphe and Place de la Concorde, then the second level of the Eiffel Tower and a cruise on the Seine.");
const parisLouvre = day("Louvre and Montmartre", "Paris", "Ride the funicular to Montmartre and Sacré-Cœur, then visit the Louvre with entry included. You can swap the Louvre for a day at Disneyland Paris at extra cost.");
const brussels = day("Brussels, then Amsterdam", "Amsterdam", "Cross into Belgium for the Grand Place, Manneken Pis and a photo stop at the Atomium, then continue to Amsterdam.");
const amsterdam = day("Keukenhof or Madurodam, and a canal cruise", "Frankfurt", "See the Keukenhof tulips in season, or the miniature park of Madurodam when the gardens are closed. After a glass-roof canal cruise, drive on to Frankfurt.");
const cologneRhine = day("Cologne, the Black Forest and Rhine Falls", "Zurich", "Visit Cologne Cathedral, watch a cuckoo clock demonstration in the Black Forest and stop at the Rhine Falls on the way to Zurich.");
const blackForest = day("The Black Forest and Rhine Falls", "Zurich", "Drive through the Black Forest with a stop at a cuckoo clock workshop, then see the Rhine Falls at Schaffhausen before Zurich.");
const titlis = day("Mt. Titlis and Lucerne", "Zurich", "Ride the revolving Rotair cable car up Mt. Titlis, then explore Lucerne, including the Chapel Bridge.");
const interlaken = (stay: string) => day("Interlaken, with optional Jungfraujoch", stay, "Spend the day in Interlaken between its two lakes, or join the excursion to Jungfraujoch, the Top of Europe, at extra cost.");
const vaduzToInnsbruck = day("Vaduz, Swarovski and Innsbruck", "Innsbruck", "Take the toy train in Vaduz, visit Swarovski Crystal Worlds in Wattens and see Innsbruck's old town and Golden Roof.");
const venice = (stay: string) => day("Venice by private boat and gondola", stay, `Arrive at St. Mark's Square by private boat and glide through the canals on a gondola, then continue to ${stay}.`);
const pisaFlorence = (stay: string) => day("Pisa and Florence", stay, `See the Leaning Tower at the Square of Miracles, then tour Florence before continuing to ${stay}.`);
const romeVatican = day("Rome and the Vatican", "Rome", "Visit St. Peter's Basilica, see the Colosseum from outside and toss a coin into the Trevi Fountain.");
const home = (city: string) => day("Fly home", undefined, `Check out and transfer to the airport in ${city} for your flight home.`);
const londonDays = [
  day("Arrive in London", "London", "Airport welcome and transfer to your hotel. The evening is free to settle in."),
  day("London city tour and the London Eye", "London", "See the Changing of the Guard, meet the wax figures at Madame Tussauds and ride the London Eye above the Thames."),
  day("Lord's and Bicester Village", "London", "Visit Lord's, the home of cricket, then shop the designer outlets at Bicester Village."),
  day("Across the Channel to Paris", "Paris", "Take the ferry from Dover to Calais and drive through the French countryside to Paris."),
];

// Days shared by the Australian tours.
const melbourneDays = [
  day("Arrive in Melbourne", "Melbourne", "Airport welcome and transfer to your hotel, then a group welcome dinner."),
  day("Great Ocean Road and the Twelve Apostles", "Melbourne", "A full day along the coast past Bells Beach and Kennett River to the Twelve Apostles."),
  day("Melbourne city, the MCG and Phillip Island", "Melbourne", "City tour and Melbourne Cricket Ground, then watch the little penguins come ashore at Phillip Island."),
];
const cairnsDays = [
  day("Fly to Cairns, then Kuranda", "Cairns", "Ride the Kuranda Scenic Railway through Barron Gorge and return over the rainforest canopy by Skyrail."),
  day("Green Island and the Great Barrier Reef", "Cairns", "Cruise to Green Island for the reef by glass-bottom boat or snorkel, with lunch on the island."),
];
const themeParks = day("Movie World and Sea World", "Gold Coast", "A day of rides, shows and marine life at two theme parks on one combined pass.");
const sydneyCity = day("Sydney city, Opera House and Bondi", "Sydney", "City tour with Mrs Macquarie's Chair and The Rocks, a guided tour inside the Opera House, three Darling Harbour attractions and Bondi Beach.");
const blueMountains = day("Featherdale and the Blue Mountains", "Sydney", "Meet koalas and kangaroos at Featherdale Wildlife Park, then see the Three Sisters and ride at Scenic World.");

const indianMeals = (b: number, l: number, d: number) => `${b} breakfasts, ${l} Indian lunches and ${d} Indian dinners, with veg, non-veg and Jain choices`;
const australianMeals = (b: number, l: number, d: number) => `${b} breakfasts, ${l} lunches and ${d} dinners, with veg, non-veg and Jain choices where available`;
const schengen = "Schengen tourist visa, including visa fees";
const australiaVisa = "Australia visa, with insurance";
const img = (slug: string) => `/departures/${slug}.webp`;

export const departures: Departure[] = [
  {
    slug: "wonders-of-europe", name: "Wonders of Europe", region: "Europe", nights: 12, groupSize: 40,
    photo: img("wonders-of-europe"), pdf: "/itineraries/avila-wonders-of-europe.pdf", alt: "The Eiffel Tower above the Seine in Paris", position: "72% 50%",
    summary: "Paris to Rome the classic way, through Amsterdam, the Black Forest, the Swiss Alps, Venice and Florence.",
    route: [{ place: "Paris", nights: 3 }, { place: "Amsterdam", nights: 1 }, { place: "Frankfurt", nights: 1 }, { place: "Zurich", nights: 3 }, { place: "Innsbruck", nights: 1 }, { place: "Vicenza", nights: 1 }, { place: "Arezzo", nights: 1 }, { place: "Rome", nights: 1 }],
    highlights: ["Eiffel Tower, 2nd level", "Louvre Museum entry", "Mt. Titlis Rotair and Cliff Walk", "Swarovski Crystal Worlds", "Venice gondola ride", "St. Peter's Basilica"],
    flights: "Return flights, into Paris and out of Rome", meals: indianMeals(12, 11, 12), visa: schengen,
    days: [parisArrival, parisCity, parisLouvre, brussels, amsterdam, blackForest, titlis, interlaken("Zurich"), vaduzToInnsbruck, venice("Vicenza"), pisaFlorence("Arezzo"), romeVatican, home("Rome")],
  },
  {
    slug: "pure-veg-wonders-of-europe", name: "Pure Veg Wonders of Europe", region: "Europe", nights: 12, groupSize: 40,
    photo: img("pure-veg-wonders-of-europe"), pdf: "/itineraries/avila-pure-veg-wonders-of-europe.pdf", alt: "Zurich old town and the river Limmat in autumn",
    summary: "The classic Paris to Rome route with pure vegetarian, Jain-friendly lunches and dinners every day.",
    route: [{ place: "Paris", nights: 3 }, { place: "Amsterdam", nights: 1 }, { place: "Frankfurt", nights: 1 }, { place: "Zurich", nights: 3 }, { place: "Innsbruck", nights: 1 }, { place: "Padova", nights: 1 }, { place: "Arezzo", nights: 1 }, { place: "Rome", nights: 1 }],
    highlights: ["Pure veg and Jain-friendly meals", "Eiffel Tower, 2nd level", "Mt. Titlis Rotair and Cliff Walk", "Swarovski Crystal Worlds", "Venice gondola ride", "St. Peter's Basilica"],
    flights: "Return flights, into Paris and out of Rome", meals: "12 breakfasts, 11 pure veg lunches and 12 pure veg dinners, Jain-friendly", visa: schengen,
    days: [parisArrival, parisCity, parisLouvre, brussels, amsterdam, blackForest, titlis, interlaken("Zurich"), vaduzToInnsbruck, venice("Padova"), pisaFlorence("Arezzo"), romeVatican, home("Rome")],
  },
  {
    slug: "grand-tour-of-europe", name: "Grand Tour of Europe", region: "Europe", nights: 15, groupSize: 40,
    photo: img("grand-tour-of-europe"), pdf: "/itineraries/avila-grand-tour-of-europe.pdf", alt: "Tower Bridge raised over the Thames in London", position: "62% 50%",
    summary: "The full sweep from London to Rome in sixteen days, for travellers who want to see it all in one trip.",
    route: [{ place: "London", nights: 3 }, { place: "Paris", nights: 3 }, { place: "Amsterdam", nights: 1 }, { place: "Frankfurt", nights: 1 }, { place: "Zurich", nights: 3 }, { place: "Innsbruck", nights: 1 }, { place: "Vicenza", nights: 1 }, { place: "Arezzo", nights: 1 }, { place: "Rome", nights: 1 }],
    highlights: ["London Eye", "Lord's Cricket Ground", "Eiffel Tower, 2nd level", "Mt. Titlis Rotair and Cliff Walk", "Venice gondola ride", "St. Peter's Basilica"],
    flights: "Return flights, into London and out of Rome", meals: indianMeals(15, 14, 15), visa: "UK and Schengen tourist visas, including visa fees",
    days: [...londonDays, parisCity, parisLouvre, brussels, amsterdam, cologneRhine, titlis, interlaken("Zurich"), vaduzToInnsbruck, venice("Vicenza"), pisaFlorence("Arezzo"), romeVatican, home("Rome")],
  },
  {
    slug: "european-splendors", name: "European Splendors", region: "Europe", nights: 11, groupSize: 40,
    photo: img("european-splendors"), pdf: "/itineraries/avila-european-splendors.pdf", alt: "Big Ben and the Houses of Parliament in London", position: "41% 50%",
    summary: "London, Paris, Amsterdam and the Swiss Alps in twelve days, with the Channel crossed by ferry.",
    route: [{ place: "London", nights: 3 }, { place: "Paris", nights: 3 }, { place: "Amsterdam", nights: 1 }, { place: "Frankfurt", nights: 1 }, { place: "Zurich", nights: 3 }],
    highlights: ["London Eye", "Madame Tussauds", "Lord's Cricket Ground", "Eiffel Tower, 2nd level", "Louvre Museum entry", "Mt. Titlis Rotair"],
    flights: "Return flights, into London and out of Zurich", meals: indianMeals(11, 10, 11), visa: "UK and Schengen tourist visas, including visa fees",
    days: [...londonDays, parisCity, parisLouvre, brussels, amsterdam, cologneRhine, titlis, interlaken("Zurich"), home("Zurich")],
  },
  {
    slug: "italy-swiss-paris-austria", name: "Italy, Swiss & Paris with Austria", region: "Europe", nights: 10, groupSize: 40,
    photo: img("italy-swiss-paris-austria"), pdf: "/itineraries/avila-italy-swiss-paris-austria.pdf", alt: "The Eiffel Tower seen from across the Seine", position: "50% 50%",
    summary: "Begin in Rome and end in Paris, with Venice, Innsbruck, the Swiss Alps and Lake Geneva between them.",
    route: [{ place: "Rome", nights: 2 }, { place: "Ferrara", nights: 1 }, { place: "Innsbruck", nights: 1 }, { place: "Zurich", nights: 2 }, { place: "Lausanne", nights: 1 }, { place: "Paris", nights: 3 }],
    highlights: ["St. Peter's Basilica", "Leaning Tower of Pisa", "Venice gondola ride", "Mt. Titlis Rotair", "Lake Geneva cruise", "Louvre Museum entry"],
    flights: "Return flights, into Rome and out of Paris", meals: "10 breakfasts, 8 Indian lunches, 1 pizza lunch and 10 Indian dinners, with veg, non-veg and Jain choices", visa: schengen,
    days: [
      day("Arrive in Rome", "Rome", "Airport welcome and transfer to your hotel. The evening is free to settle in."),
      day("Rome and the Vatican", "Rome", "See the Colosseum and Roman Forum, visit St. Peter's Basilica and stop at the Trevi Fountain."),
      pisaFlorence("Ferrara"), venice("Innsbruck"),
      day("Innsbruck, Swarovski and Vaduz", "Zurich", "Walk Innsbruck's old town and Golden Roof, visit Swarovski Crystal Worlds and take the toy train in Vaduz on the way to Zurich."),
      titlis, interlaken("Lausanne"),
      day("Lake Geneva, Chillon Castle and on to Paris", "Paris", "Cruise from Lausanne to Montreux, stop at Chillon Castle on the lakeshore, then drive to Paris."),
      parisCity, parisLouvre, home("Paris"),
    ],
  },
  {
    slug: "glimpses-of-europe", name: "Glimpses of Europe", region: "Europe", nights: 8, groupSize: 40,
    photo: img("glimpses-of-europe"), pdf: "/itineraries/avila-glimpses-of-europe.pdf", alt: "Pink tulips in front of canal houses in Amsterdam", position: "68% 50%",
    summary: "Five countries in nine days: Paris, Brussels, Amsterdam, the Black Forest and the Swiss Alps.",
    route: [{ place: "Paris", nights: 3 }, { place: "Amsterdam", nights: 1 }, { place: "Frankfurt", nights: 1 }, { place: "Zurich", nights: 3 }],
    highlights: ["Eiffel Tower, 2nd level", "Louvre Museum entry", "Keukenhof or Madurodam", "Amsterdam canal cruise", "Rhine Falls", "Mt. Titlis Rotair"],
    flights: "Return flights, into Paris and out of Zurich", meals: indianMeals(8, 7, 8), visa: schengen,
    // Days 6, 8 and 9 are blank in the source; filled from the sister tours, as in the PDF.
    days: [parisArrival, parisCity, parisLouvre, brussels, amsterdam, blackForest, titlis, interlaken("Zurich"), home("Zurich")],
  },
  {
    slug: "swiss-paris-magic", name: "Swiss Paris Magic", region: "Europe", nights: 6, groupSize: 40,
    photo: img("swiss-paris-magic"), pdf: "/itineraries/avila-swiss-paris-magic.pdf", alt: "The Louvre and its glass pyramid at dusk", position: "76% 50%",
    summary: "A week that pairs the Swiss Alps and Lake Geneva with three nights in Paris.",
    route: [{ place: "Zurich", nights: 2 }, { place: "Lausanne", nights: 1 }, { place: "Paris", nights: 3 }],
    highlights: ["Mt. Titlis Rotair and Cliff Walk", "Lucerne old town", "Lake Geneva cruise", "Eiffel Tower, 2nd level", "Seine river cruise", "Louvre Museum entry"],
    flights: "Return flights, into Zurich and out of Paris", meals: indianMeals(6, 5, 6), visa: schengen,
    days: [
      day("Arrive in Zurich", "Zurich", "Airport welcome and transfer to your hotel. The evening is free to settle in."),
      titlis, interlaken("Lausanne"),
      day("Lake Geneva, Chillon Castle and on to Paris", "Paris", "Cruise from Lausanne to Montreux, stop at Chillon Castle on the lakeshore, then drive to Paris."),
      parisCity, parisLouvre, home("Paris"),
    ],
  },
  {
    slug: "wonders-of-australia", name: "Wonders of Australia", region: "Australia & New Zealand", nights: 9, groupSize: 40,
    photo: img("wonders-of-australia"), pdf: "/itineraries/avila-wonders-of-australia.pdf", alt: "Sydney Opera House and the harbour", position: "70% 50%",
    summary: "Melbourne, the Great Barrier Reef, the Gold Coast and Sydney in one ten-day trip.",
    route: [{ place: "Melbourne", nights: 3 }, { place: "Cairns", nights: 2 }, { place: "Gold Coast", nights: 2 }, { place: "Sydney", nights: 2 }],
    highlights: ["Great Ocean Road", "Phillip Island penguins", "Kuranda railway and Skyrail", "Green Island reef cruise", "Movie World and Sea World", "Blue Mountains"],
    flights: "Return flights, into Melbourne and out of Sydney", meals: australianMeals(8, 8, 9), visa: australiaVisa,
    days: [
      ...melbourneDays, ...cairnsDays,
      day("Fly to the Gold Coast", "Gold Coast", "Transfer to your hotel and enjoy a free afternoon on the beach at Surfers Paradise."),
      themeParks,
      day("Fly to Sydney", "Sydney", "City tour with Opera House and Harbour Bridge views and The Rocks, then three Darling Harbour attractions."),
      blueMountains, home("Sydney"),
    ],
  },
  {
    slug: "glimpses-of-australia-cairns", name: "Glimpses of Australia with Cairns", region: "Australia & New Zealand", nights: 8, groupSize: 40,
    photo: img("glimpses-of-australia-cairns"), pdf: "/itineraries/avila-glimpses-of-australia-cairns.pdf", alt: "A palm-fringed tropical beach in Queensland", position: "30% 50%",
    summary: "The Great Barrier Reef and the rainforest, between Melbourne and Sydney.",
    route: [{ place: "Melbourne", nights: 3 }, { place: "Cairns", nights: 2 }, { place: "Sydney", nights: 3 }],
    highlights: ["Great Ocean Road", "Phillip Island penguins", "Kuranda railway and Skyrail", "Green Island reef cruise", "Inside the Sydney Opera House", "Blue Mountains"],
    flights: "Return flights, into Melbourne and out of Sydney", meals: australianMeals(7, 7, 8), visa: australiaVisa,
    days: [
      ...melbourneDays, ...cairnsDays,
      day("Fly to Sydney", "Sydney", "A relaxed morning in Cairns, then fly south and settle in for an easy evening."),
      sydneyCity, blueMountains, home("Sydney"),
    ],
  },
  {
    slug: "glimpses-of-australia-gold-coast", name: "Glimpses of Australia with Gold Coast", region: "Australia & New Zealand", nights: 8, groupSize: 40,
    photo: img("glimpses-of-australia-gold-coast"), pdf: "/itineraries/avila-glimpses-of-australia-gold-coast.pdf", alt: "The Gold Coast skyline and beach at sunset", position: "24% 50%",
    summary: "Theme parks and beaches on the Gold Coast, between Melbourne and Sydney.",
    route: [{ place: "Melbourne", nights: 3 }, { place: "Gold Coast", nights: 2 }, { place: "Sydney", nights: 3 }],
    highlights: ["Great Ocean Road", "Phillip Island penguins", "Surfers Paradise", "Movie World and Sea World", "Inside the Sydney Opera House", "Blue Mountains"],
    flights: "Return flights, into Melbourne and out of Sydney", meals: australianMeals(7, 7, 8), visa: australiaVisa,
    days: [
      ...melbourneDays,
      day("Fly to the Gold Coast", "Gold Coast", "Transfer to your hotel and enjoy a free afternoon on the beach at Surfers Paradise."),
      themeParks,
      day("Fly to Sydney", "Sydney", "A leisurely morning on the coast, then a short flight south and an easy evening."),
      sydneyCity, blueMountains, home("Sydney"),
    ],
  },
  {
    slug: "magical-sydney-melbourne", name: "Magical Sydney and Melbourne", region: "Australia & New Zealand", nights: 7, groupSize: 40,
    photo: img("magical-sydney-melbourne"), pdf: "/itineraries/avila-magical-sydney-melbourne.pdf", alt: "The Melbourne skyline reflected in a lake", position: "72% 50%",
    summary: "An introduction to Australia's east coast, with a night in Canberra on the way.",
    route: [{ place: "Melbourne", nights: 3 }, { place: "Canberra", nights: 1 }, { place: "Sydney", nights: 3 }],
    highlights: ["Great Ocean Road", "Melbourne Cricket Ground", "Phillip Island penguins", "Parliament House, Canberra", "Inside the Sydney Opera House", "Blue Mountains"],
    flights: "Return flights, into Melbourne and out of Sydney", meals: australianMeals(6, 6, 7), visa: australiaVisa,
    days: [
      ...melbourneDays,
      day("Melbourne to Canberra", "Canberra", "Travel north by coach through country towns and farmland to the national capital."),
      day("Canberra, then Sydney", "Sydney", "Visit Parliament House and the Australian War Memorial, then drive through the Southern Highlands to Sydney."),
      sydneyCity, blueMountains, home("Sydney"),
    ],
  },
  {
    slug: "new-zealand-scenic-journey", name: "New Zealand, the Ultimate Scenic Journey", region: "Australia & New Zealand", nights: 10, groupSize: 30,
    photo: img("new-zealand-scenic-journey"), pdf: "/itineraries/avila-new-zealand-scenic-journey.pdf", alt: "Snow-capped mountains across a lake in New Zealand", position: "38% 50%",
    summary: "Both islands by coach, ferry and scenic train, from Auckland to Queenstown and Milford Sound.",
    route: [{ place: "Auckland", nights: 2 }, { place: "Rotorua", nights: 1 }, { place: "Wellington", nights: 1 }, { place: "Christchurch", nights: 2 }, { place: "Franz Josef", nights: 1 }, { place: "Queenstown", nights: 3 }],
    highlights: ["Waitomo Glowworm Caves", "Te Puia Māori evening", "Interislander ferry", "TranzAlpine scenic train", "Milford Sound cruise", "Skyline Gondola"],
    flights: "Return flights from Bengaluru, into Auckland and out of Queenstown", meals: "9 breakfasts, 9 lunches and 10 dinners, a mix of Indian and local food", visa: "New Zealand visa",
    days: [
      day("Arrive in Auckland", "Auckland", "Airport welcome, transfer to your hotel and an Indian welcome dinner."),
      day("Auckland and the Sky Tower", "Auckland", "City tour of the harbour and waterfront, with the view from the Sky Tower observation deck."),
      day("Waitomo caves and Rotorua", "Rotorua", "See the glowworm grotto at Waitomo, then spend the evening with Māori culture at Te Puia."),
      day("Huka Falls and Wellington", "Wellington", "Stop at Huka Falls on the way south, then see Wellington's Parliament precinct and waterfront."),
      day("Across Cook Strait to Christchurch", "Christchurch", "Sail through the Marlborough Sounds on the Interislander, then drive down to Christchurch."),
      day("Christchurch", "Christchurch", "Visit the International Antarctic Centre and take a boat ride through the Botanic Gardens."),
      day("TranzAlpine train to Franz Josef", "Franz Josef", "Cross the Southern Alps by scenic train to Greymouth, then drive down the West Coast."),
      day("Wanaka and Queenstown", "Queenstown", "Travel by way of Lake Wanaka and a lavender farm to Queenstown."),
      day("Milford Sound", "Queenstown", "A full day in Fiordland National Park, with a cruise among the cliffs and waterfalls of Milford Sound."),
      day("Arrowtown and Queenstown", "Queenstown", "Walk the gold-rush streets of Arrowtown, then ride the Skyline Gondola and visit The Dreamery and the Ice Bar."),
      home("Queenstown"),
    ],
  },
];

// Shown on the home page; the rest are on /group-departures.
export const featuredDepartures = ["wonders-of-europe", "pure-veg-wonders-of-europe", "wonders-of-australia", "new-zealand-scenic-journey"]
  .map((s) => departures.find((d) => d.slug === s)!);
