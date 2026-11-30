// Everything a non-developer is likely to change lives here:
// contact details, board destinations, journeys and client names.

export const contact = {
  phone: "+91 40 3517 7787",
  phoneHref: "tel:+914035177787",
  email: "info@avila.co.in",
  hours: "10 am to 6 pm",
  company: "Avila Tours & Travels Pvt. Ltd.",
  headOffice: "Hyderabad", // not shown prominently: Avila serves travellers across India
};

// [board name, gate, remark, enquiry option]
export const boardDestinations: [string, string, string, string][] = [
  ["PARIS", "B4", "Boarding", "Europe"],
  ["BALI", "H2", "On time", "Bali"],
  ["LEH LADAKH", "H7", "On time", "Ladakh"],
  ["ZURICH", "B1", "Final call", "Europe"],
  ["KOCHI", "H3", "On time", "Kerala"],
  ["DUBAI", "B6", "Boarding", "Dubai"],
  ["ISTANBUL", "H5", "On time", "Turkey"],
  ["SINGAPORE", "B2", "Delayed", "Singapore"],
  ["HANOI", "H8", "On time", "Vietnam"],
  ["COLOMBO", "H1", "Boarding", "Sri Lanka"],
  ["MANALI", "H4", "On time", "Himachal"],
  ["ROME", "B3", "On time", "Europe"],
];

export const enquiryOptions = [
  "Europe", "Bali", "Ladakh", "Kerala", "Dubai", "Turkey", "Singapore", "Vietnam",
  "Sri Lanka", "Himachal", "Tamil Nadu", "Maharashtra", "Madhya Pradesh",
  "Corporate account", "Somewhere else",
];

export type Trip = {
  from: string; to: string; fromCity: string; toCity: string;
  name: string; duration: string; stay: string; route: string; option: string;
  region: "International" | "Domestic";
  photo: string;
};

// Packages listed on the old site: 7 international, 6 domestic.
export const trips: Trip[] = [
  { from: "CDG", to: "MUC", fromCity: "Paris", toCity: "Munich", name: "Europe Classic", photo: "/destinations/europe.webp", duration: "10N / 11D", stay: "4-star", route: "7 countries", option: "Europe", region: "International" },
  { from: "CDG", to: "FCO", fromCity: "Paris", toCity: "Rome", name: "Europe with Italy", photo: "/destinations/europe.webp", duration: "14N / 15D", stay: "4-star", route: "Adds Venice, Florence", option: "Europe", region: "International" },
  { from: "YOU", to: "DPS", fromCity: "Your city", toCity: "Bali", name: "Bali", photo: "/destinations/bali.webp", duration: "Flexible", stay: "Your pick", route: "Honeymoon favourite", option: "Bali", region: "International" },
  { from: "YOU", to: "DXB", fromCity: "Your city", toCity: "Dubai", name: "Dubai", photo: "/destinations/dubai.webp", duration: "Flexible", stay: "Your pick", route: "City and desert", option: "Dubai", region: "International" },
  { from: "YOU", to: "IST", fromCity: "Your city", toCity: "Istanbul", name: "Turkey", photo: "/destinations/turkey.webp", duration: "Flexible", stay: "Your pick", route: "Istanbul, Cappadocia", option: "Turkey", region: "International" },
  { from: "YOU", to: "SIN", fromCity: "Your city", toCity: "Singapore", name: "Singapore", photo: "/destinations/singapore.webp", duration: "Flexible", stay: "Your pick", route: "Family friendly", option: "Singapore", region: "International" },
  { from: "YOU", to: "CMB", fromCity: "Your city", toCity: "Colombo", name: "Sri Lanka", photo: "/destinations/sri-lanka.webp", duration: "Flexible", stay: "Your pick", route: "Hills, tea and coast", option: "Sri Lanka", region: "International" },
  { from: "YOU", to: "HAN", fromCity: "Your city", toCity: "Hanoi", name: "Vietnam", photo: "/destinations/vietnam.webp", duration: "Flexible", stay: "Your pick", route: "Hanoi, Ha Long Bay", option: "Vietnam", region: "International" },
  { from: "YOU", to: "IXL", fromCity: "Your city", toCity: "Leh", name: "Ladakh", photo: "/destinations/ladakh.webp", duration: "Flexible", stay: "Your pick", route: "High passes", option: "Ladakh", region: "Domestic" },
  { from: "YOU", to: "COK", fromCity: "Your city", toCity: "Kochi", name: "Kerala", photo: "/destinations/kerala.webp", duration: "Flexible", stay: "Your pick", route: "Backwaters", option: "Kerala", region: "Domestic" },
  { from: "YOU", to: "KUU", fromCity: "Your city", toCity: "Kullu", name: "Himachal", photo: "/destinations/himachal.webp", duration: "Flexible", stay: "Your pick", route: "Manali and the hills", option: "Himachal", region: "Domestic" },
  { from: "YOU", to: "MAA", fromCity: "Your city", toCity: "Chennai", name: "Tamil Nadu", photo: "/destinations/tamil-nadu.webp", duration: "Flexible", stay: "Your pick", route: "Temple towns", option: "Tamil Nadu", region: "Domestic" },
  { from: "YOU", to: "BOM", fromCity: "Your city", toCity: "Mumbai", name: "Maharashtra", photo: "/destinations/maharashtra.webp", duration: "Flexible", stay: "Your pick", route: "Coast and caves", option: "Maharashtra", region: "Domestic" },
  { from: "YOU", to: "HJR", fromCity: "Your city", toCity: "Khajuraho", name: "Madhya Pradesh", photo: "/destinations/madhya-pradesh.webp", duration: "Flexible", stay: "Your pick", route: "Temples and tigers", option: "Madhya Pradesh", region: "Domestic" },
];

// Client logos from the old site (About page and home page logo walls).
export const clients: { name: string; logo: string }[] = [
  { name: "AVEVA", logo: "/logos/aveva.webp" },
  { name: "Aparna", logo: "/logos/aparna.webp" },
  { name: "Gland", logo: "/logos/gland.webp" },
  { name: "Everest Organics", logo: "/logos/everest-organics.webp" },
  { name: "Meghmani Organics", logo: "/logos/meghmani-organics.webp" },
  { name: "Alkali Metals", logo: "/logos/alkali-metals.webp" },
  { name: "Ocimum Labs", logo: "/logos/ocimum-labs.webp" },
  { name: "Amish Crop Sciences", logo: "/logos/amish.webp" },
  { name: "FTCCI", logo: "/logos/ftcci.webp" },
  { name: "Sainor Laboratories", logo: "/logos/sainor-laboratories.webp" },
  { name: "Aryastha Life Sciences", logo: "/logos/aryastha.webp" },
  { name: "East Pharma Technologies", logo: "/logos/east-pharma.webp" },
  { name: "Tyche Industries", logo: "/logos/tyche.webp" },
  { name: "Auro Infra", logo: "/logos/auro-infra.webp" },
  { name: "Credo Life Sciences", logo: "/logos/credo-life-sciences.webp" },
  { name: "Virtuous Life Sciences", logo: "/logos/virtuous-life-sciences.webp" },
  { name: "Dharani Constructions", logo: "/logos/dharani-constructions.webp" },
  { name: "Fusion Health Care", logo: "/logos/fusion-health-care.webp" },
  { name: "Farmfields", logo: "/logos/farmfields.webp" },
  { name: "Metrochem", logo: "/logos/metrochem.webp" },
  { name: "Gelcaps", logo: "/logos/gelcaps.webp" },
  { name: "Inchem", logo: "/logos/inchem.webp" },
  { name: "Leads Pharma", logo: "/logos/leads-pharma.webp" },
  { name: "Nifty Labs", logo: "/logos/nifty-labs.webp" },
  { name: "Sri Krishna Pharma", logo: "/logos/sri-krishna-pharma.webp" },
  { name: "Srini", logo: "/logos/srini.webp" },
  { name: "Tagoor", logo: "/logos/tagoor.webp" },
  { name: "Sparkvee", logo: "/logos/sparkvee.webp" },
  { name: "Sahasra Crop Science", logo: "/logos/sahasra.webp" },
  { name: "Shodhana", logo: "/logos/shodhana.svg" },
  { name: "Essen Infra", logo: "/logos/essen-infra.webp" },
  { name: "Fertis India", logo: "/logos/fertis.webp" },
  { name: "Malladi", logo: "/logos/malladi.webp" },
  { name: "Sudhakar Profile Systems", logo: "/logos/sudhakar.webp" },
  { name: "Centre for Good Governance", logo: "/logos/centre-for-good-governance.webp" },
  { name: "Builders' Association of India", logo: "/logos/builders-association-of-india.webp" },
  { name: "iVRS", logo: "/logos/ivrs.webp" },
  { name: "AR Life Sciences", logo: "/logos/ar-life-sciences.webp" },
  { name: "ASR Alamdad", logo: "/logos/asr-alamdad.webp" },
  { name: "Enanti", logo: "/logos/enanti.webp" },
  { name: "Anwita", logo: "/logos/anwita.webp" },
  { name: "Kevy's", logo: "/logos/kevys.webp" },
  { name: "Maithri", logo: "/logos/maithri.webp" },
  { name: "QG Pharma", logo: "/logos/qg-pharma.webp" },
  { name: "Orem Access Bio", logo: "/logos/orem-access-bio.webp" },
  { name: "Manasvi Life Sciences", logo: "/logos/manasvi-life-sciences.webp" },
  { name: "Pravesha", logo: "/logos/pravesha.webp" },
  { name: "Lee Pharma", logo: "/logos/lee-pharma.webp" },
  { name: "GMK Labs", logo: "/logos/gmk-labs.webp" },
];

// Flip-counter stats. Text is shown on split-flap tiles, so keep it short.
export const stats = [
  { value: "23+", label: "Years our founder has spent in travel" },
  { value: "100+", label: "Companies and families who travel with us" },
  { value: "4.88", label: "Average rating from our clients" },
  { value: "15", label: "Travel services under one roof" },
];

export const services = [
  "Corporate travel management", "Leisure travel, domestic and overseas", "Conference and incentive tours",
  "Meetings and exhibitions", "Event management", "Trade fairs and specialised tours", "Visa services",
  "Passport services", "FRRO registration for foreign nationals", "Translation and consulate legalisation",
  "Overseas travel insurance", "Hotels in India and abroad", "Car rental", "Eurail and BritRail tickets",
  "Air tickets, domestic and international",
];

export const holidayPerks = [
  "Home-style food wherever you go",
  "The right car, with an experienced driver on request",
  "Local guides who know the place",
  "A tour manager who travels with groups",
  "Someone a call or message away the whole trip",
];

// Client reviews from the old site, quoted word for word (excerpts). Placeholder entries left out.
export const testimonials = [
  {
    name: "Anisha Goel",
    trip: "Custom holiday",
    quote: "Everything was meticulously planned and customized to perfection, tailored precisely to my preferences. Thank you for making my journey unforgettable!",
  },
  {
    name: "Sarath & Sushmita",
    trip: "Rajasthan",
    quote: "Every hotel provided was a heritage property which gave the feel of Rajasthan. On the whole it was really a great experience and I would definitely recommend to plan tours with Avila.",
  },
  {
    name: "Dr. Akash",
    trip: "South of Portugal",
    quote: "It was a wonderful trip to South of Portugal & we enjoyed it. Please convey my thanks to Ms. Laxmi.",
  },
];

export const founder = {
  name: "Laxmi Angara",
  role: "Founder and Business Head",
  years: 23,
  photo: "/founder/laxmi-angara.webp",
  jetPhoto: "/founder/laxmi-with-jet.webp",
  bio: "Laxmi has spent more than 23 years in travel. Her customer-first way of working shaped Avila into a name companies and families trust, across corporate, leisure and custom-made travel.",
};

export const crew = [
  { name: "Aditya Angara", photo: "/team/aditya-angara.webp", role: "Asst. Manager, Sales & Marketing" },
  { name: "Ruma Shaheen", photo: "/team/ruma-shaheen.webp", role: "MICE Operations Manager" },
  { name: "Ashraf Hussain", photo: "/team/ashraf-hussain.webp", role: "Manager, Flight Operations" },
  { name: "Miraj Khan", photo: "/team/miraj-khan.webp", role: "Manager, Flight Operations" },
  { name: "Sainath Katatr", photo: "/team/sainath-katatr.webp", role: "Sr. Visa Executive" },
  { name: "Kamal Goud Chinnapilla", photo: "/team/kamal-goud-chinnapilla.webp", role: "Sales Executive" },
  { name: "Dhanalakshmi Bachu", photo: "/team/dhanalakshmi-bachu.webp", role: "Accountant" },
  { name: "Arsha Nihari", photo: "/team/arsha-nihari.webp", role: "Junior Accountant" },
];
