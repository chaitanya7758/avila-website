// Everything a non-developer is likely to change lives here:
// contact details, board destinations, journeys and client names.

export const contact = {
  phone: "+91 40 3517 7787",
  phoneHref: "tel:+914035177787",
  email: "info@avila.co.in",
  hours: "10 am to 6 pm",
  company: "Avila Tours & Travels Pvt. Ltd.",
  city: "Hyderabad",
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
};

export const trips: Trip[] = [
  { from: "CDG", to: "MUC", fromCity: "Paris", toCity: "Munich", name: "Europe Classic", duration: "10N / 11D", stay: "4-star", route: "7 countries", option: "Europe" },
  { from: "CDG", to: "FCO", fromCity: "Paris", toCity: "Rome", name: "Europe with Italy", duration: "14N / 15D", stay: "4-star", route: "Adds Venice, Florence", option: "Europe" },
  { from: "HYD", to: "DPS", fromCity: "Hyderabad", toCity: "Bali", name: "Bali", duration: "Flexible", stay: "Your pick", route: "Honeymoon favourite", option: "Bali" },
  { from: "HYD", to: "IXL", fromCity: "Hyderabad", toCity: "Leh", name: "Ladakh", duration: "Flexible", stay: "Your pick", route: "High passes", option: "Ladakh" },
  { from: "HYD", to: "COK", fromCity: "Hyderabad", toCity: "Kochi", name: "Kerala", duration: "Flexible", stay: "Your pick", route: "Backwaters", option: "Kerala" },
  { from: "HYD", to: "DXB", fromCity: "Hyderabad", toCity: "Dubai", name: "Dubai", duration: "Flexible", stay: "Your pick", route: "City and desert", option: "Dubai" },
  { from: "HYD", to: "IST", fromCity: "Hyderabad", toCity: "Istanbul", name: "Turkey", duration: "Flexible", stay: "Your pick", route: "Istanbul, Cappadocia", option: "Turkey" },
  { from: "HYD", to: "SIN", fromCity: "Hyderabad", toCity: "Singapore", name: "Singapore", duration: "Flexible", stay: "Your pick", route: "Family friendly", option: "Singapore" },
];

export const clients = ["Aparna", "AVEVA", "Alkali Metals", "Everest Organics", "and 50+ more companies"];
