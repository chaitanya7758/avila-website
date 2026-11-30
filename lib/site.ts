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
};

// Packages listed on the old site: 7 international, 6 domestic.
export const trips: Trip[] = [
  { from: "CDG", to: "MUC", fromCity: "Paris", toCity: "Munich", name: "Europe Classic", duration: "10N / 11D", stay: "4-star", route: "7 countries", option: "Europe", region: "International" },
  { from: "CDG", to: "FCO", fromCity: "Paris", toCity: "Rome", name: "Europe with Italy", duration: "14N / 15D", stay: "4-star", route: "Adds Venice, Florence", option: "Europe", region: "International" },
  { from: "YOU", to: "DPS", fromCity: "Your city", toCity: "Bali", name: "Bali", duration: "Flexible", stay: "Your pick", route: "Honeymoon favourite", option: "Bali", region: "International" },
  { from: "YOU", to: "DXB", fromCity: "Your city", toCity: "Dubai", name: "Dubai", duration: "Flexible", stay: "Your pick", route: "City and desert", option: "Dubai", region: "International" },
  { from: "YOU", to: "IST", fromCity: "Your city", toCity: "Istanbul", name: "Turkey", duration: "Flexible", stay: "Your pick", route: "Istanbul, Cappadocia", option: "Turkey", region: "International" },
  { from: "YOU", to: "SIN", fromCity: "Your city", toCity: "Singapore", name: "Singapore", duration: "Flexible", stay: "Your pick", route: "Family friendly", option: "Singapore", region: "International" },
  { from: "YOU", to: "CMB", fromCity: "Your city", toCity: "Colombo", name: "Sri Lanka", duration: "Flexible", stay: "Your pick", route: "Hills, tea and coast", option: "Sri Lanka", region: "International" },
  { from: "YOU", to: "HAN", fromCity: "Your city", toCity: "Hanoi", name: "Vietnam", duration: "Flexible", stay: "Your pick", route: "Hanoi, Ha Long Bay", option: "Vietnam", region: "International" },
  { from: "YOU", to: "IXL", fromCity: "Your city", toCity: "Leh", name: "Ladakh", duration: "Flexible", stay: "Your pick", route: "High passes", option: "Ladakh", region: "Domestic" },
  { from: "YOU", to: "COK", fromCity: "Your city", toCity: "Kochi", name: "Kerala", duration: "Flexible", stay: "Your pick", route: "Backwaters", option: "Kerala", region: "Domestic" },
  { from: "YOU", to: "KUU", fromCity: "Your city", toCity: "Kullu", name: "Himachal", duration: "Flexible", stay: "Your pick", route: "Manali and the hills", option: "Himachal", region: "Domestic" },
  { from: "YOU", to: "MAA", fromCity: "Your city", toCity: "Chennai", name: "Tamil Nadu", duration: "Flexible", stay: "Your pick", route: "Temple towns", option: "Tamil Nadu", region: "Domestic" },
  { from: "YOU", to: "BOM", fromCity: "Your city", toCity: "Mumbai", name: "Maharashtra", duration: "Flexible", stay: "Your pick", route: "Coast and caves", option: "Maharashtra", region: "Domestic" },
  { from: "YOU", to: "HJR", fromCity: "Your city", toCity: "Khajuraho", name: "Madhya Pradesh", duration: "Flexible", stay: "Your pick", route: "Temples and tigers", option: "Madhya Pradesh", region: "Domestic" },
];

// Client names from the logo wall on the old site's About page.
export const clients = [
  "Aparna", "AVEVA", "Alkali Metals", "Everest Organics", "Auro Infra", "Aryastha", "Amish",
  "Credo", "Dharani", "East Pharma", "Essen", "Farmfields", "Fertis India", "Saharas",
  "Shodhana", "SK Pharma", "Sparkvee", "Srini", "Tagoor", "Tyche",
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
  bio: "Laxmi has spent more than 23 years in travel. Her customer-first way of working shaped Avila into a name companies and families trust, across corporate, leisure and custom-made travel.",
};

export const crew = [
  { name: "Aditya Angara", role: "Asst. Manager, Sales & Marketing" },
  { name: "Ruma Shaheen", role: "MICE Operations Manager" },
  { name: "Ashraf Hussain", role: "Manager, Flight Operations" },
  { name: "Miraj Khan", role: "Manager, Flight Operations" },
  { name: "Sainath Katatr", role: "Sr. Visa Executive" },
  { name: "Kamal Goud Chinnapilla", role: "Sales Executive" },
  { name: "Dhanalakshmi Bachu", role: "Accountant" },
  { name: "Arsha Nihari", role: "Junior Accountant" },
];
