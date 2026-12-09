// Everything a non-developer is likely to change lives here:
// contact details, hero photos, holidays, services and client names.

export const contact = {
  phone: "+91 40 3517 7787",
  phoneHref: "tel:+914035177787",
  email: "info@avila.co.in",
  hours: "10 am to 6 pm",
  company: "Avila Tours & Travels Pvt. Ltd.",
  headOffice: "Hyderabad", // not shown prominently: Avila serves travellers across India
};

// The large arch photo in the hero rotates through these.
export const heroSlides = [
  { name: "Kerala", note: "Backwaters, Kathakali and slow days by the sea", photo: "/destinations/kerala.webp", alt: "Kathakali dancers in full costume at a street festival in Kerala" },
  { name: "Ladakh", note: "High passes and the quiet of the mountains", photo: "/destinations/ladakh.webp", alt: "Snow-capped mountains above a green valley in Ladakh" },
  { name: "Europe", note: "Seven countries, one easy itinerary", photo: "/destinations/europe.webp", alt: "Sunset over grand old buildings in a European city" },
  { name: "Tamil Nadu", note: "Temple towns and living traditions", photo: "/destinations/tamil-nadu.webp", alt: "A colourful carved temple tower in Tamil Nadu" },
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

// From the official company profile (Dec 2026): 16 products and services.
export const services = [
  "Corporate travel management", "Flights, domestic and international", "Hotels, domestic and international",
  "Visa facilitation", "Passport assistance", "Travel insurance", "Web and tele check-in for senior executives",
  "Airport transfers", "Car rental", "Eurail and BritRail passes", "Cruise bookings", "Leisure holiday packages",
  "MICE and conference management", "Incentive tours", "Translation services", "Consulate and document legalisation",
];

// The four specialised divisions from the company profile.
export const divisions = [
  {
    name: "Corporate & business travel",
    line: "Travel programmes that cut cost and keep executives moving, with support before, during and after every trip.",
    photo: "/scenes/aircraft.webp", alt: "Business jet on the tarmac at dusk",
    items: ["Corporate conferences", "Regional meetings", "Buyer-seller meets", "Annual offsites", "Team building", "Executive retreats"],
    cta: "Corporate account",
  },
  {
    name: "Luxury leisure",
    line: "Tailor-made domestic and international holidays. Unique, comfortable and unforgettable.",
    photo: "/scenes/vacation.webp", alt: "Green islands in a blue sea",
    items: ["Customised luxury holidays", "Family vacations", "Honeymoons", "Festival journeys", "Group tours", "Exclusive getaways"],
    cta: "Somewhere else",
  },
  {
    name: "MICE",
    line: "Meetings, incentives, conferences and exhibitions, from venue and logistics to the last delegate home.",
    photo: "/scenes/main.webp", alt: "A waterfront city skyline under evening clouds",
    items: ["Meetings", "Incentive programmes", "Conferences", "Product launches", "Dealer meets", "Reward and recognition tours"],
    cta: "Corporate account",
  },
  {
    name: "Trade fairs & exhibitions",
    line: "Delegations to trade fairs in India and worldwide, so your team can focus on the business.",
    photo: "/founder/fira-barcelona.webp", alt: "Avila delegation at the Fira Barcelona trade fair",
    items: ["Flights", "Visa assistance", "Hotels near the venue", "Ground transport", "Exhibition registration", "Local assistance"],
    cta: "Corporate account",
  },
];

export const whyAvila = [
  { title: "25+ years of trust", text: "Founded by professionals with over 25 years in global travel management." },
  { title: "24/7 assistance", text: "Round-the-clock support, and immediate help when plans are disrupted." },
  { title: "One account manager", text: "A single point of contact for faster answers and seamless coordination." },
  { title: "Fair, transparent pricing", text: "Competitive fares and rates, without cutting corners on service." },
];

export const stats = [
  { value: "25+", label: "years in global travel" },
  { value: "100+", label: "corporate and family clients" },
  { value: "4", label: "accreditations and awards" },
  { value: "24/7", label: "travel assistance" },
];

// Accreditations and awards, from the credentials deck. Images in public/recognition/.
// The awards section is a photo gallery: each item shows the image itself, with a short caption.
export type RecognitionItem = { src: string; w: number; h: number; alt: string; title: string; note: string };

export const awardPhotos: RecognitionItem[] = [
  { src: "/recognition/award-photo-1.webp", w: 656, h: 782, alt: "Laxmi Angara holding the FTCCI Excellence Award 2026 trophy at the ceremony", title: "FTCCI Excellence Award 2026", note: "Excellence in Tourism Promotion & Hospitality" },
  { src: "/recognition/award-photo-2.webp", w: 660, h: 782, alt: "The Avila team with the FTCCI Excellence Award trophy and citation", title: "Receiving the award", note: "9 June 2026, from the Hon'ble Chief Minister of Telangana" },
  { src: "/recognition/ftcci-award.webp", w: 1200, h: 1673, alt: "FTCCI Excellence Awards 2026 announcement: Avila Tours & Travels Pvt. Ltd. honoured for Excellence in Tourism Promotion & Hospitality", title: "Presented by FTCCI", note: "Federation of Telangana Chambers of Commerce and Industry" },
];

export const certificates: RecognitionItem[] = [
  { src: "/recognition/iata-certificate.webp", w: 1400, h: 990, alt: "IATA Certificate of Accreditation for Avila Tours and Travels Private Limited, 2026", title: "IATA accredited", note: "Certified travel agent, IATA code 14016531" },
  { src: "/recognition/etoa-certificate.webp", w: 1100, h: 1555, alt: "ETOA certificate: Avila Tours and Travels Pvt Ltd is a member of ETOA 2026", title: "ETOA member 2026", note: "European Tourism Association" },
  { src: "/recognition/amadeus-letter.webp", w: 1100, h: 1555, alt: "Letter from Amadeus India recommending Avila Tours and Travels for IATA accreditation", title: "Amadeus GDS partner", note: "Selling Platform user since 2022" },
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
    stamp: "/destinations/kerala.webp",
    quote: "Everything was meticulously planned and customized to perfection, tailored precisely to my preferences. Thank you for making my journey unforgettable!",
  },
  {
    name: "Sarath & Sushmita",
    trip: "Rajasthan",
    stamp: "/destinations/madhya-pradesh.webp",
    quote: "Every hotel provided was a heritage property which gave the feel of Rajasthan. On the whole it was really a great experience and I would definitely recommend to plan tours with Avila.",
  },
  {
    name: "Dr. Akash",
    trip: "South of Portugal",
    stamp: "/destinations/europe.webp",
    quote: "It was a wonderful trip to South of Portugal & we enjoyed it. Please convey my thanks to Ms. Laxmi.",
  },
];

export const founder = {
  name: "Laxmi Angara",
  role: "Founder and Business Head",
  years: 25,
  photo: "/founder/laxmi-angara.webp",
  jetPhoto: "/founder/laxmi-with-jet.webp",
  bio: "Avila International is the trade name of Avila Tours and Travels Pvt. Ltd., founded by professionals with more than 25 years in global travel management. Laxmi's customer-first way of working shaped it into a name companies and families trust, across corporate travel, luxury holidays, MICE and trade fairs.",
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
