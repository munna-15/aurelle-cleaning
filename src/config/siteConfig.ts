/**
 * SINGLE SOURCE OF TRUTH — edit this file to rebrand the whole site.
 * `icon` values must be keys in src/components/icons.ts.
 */
export type CleanType = "standard" | "deep" | "moveOut";
export type Frequency = "oneTime" | "weekly" | "biWeekly";

export interface SiteConfig {
  businessName: string; tagline: string; phone: string; phoneHref: string; email: string;
  currency: "$" | "£"; city: string; region: string; address: string; serviceAreas: string[]; hours: { days: string; time: string }[];
  theme: { brand: string; brandDark: string; accent: string; ink: string; soft: string; paper: string };
  pricing: { base: Record<CleanType, number>; perBedroom: number; perBathroom: number; frequencyDiscount: Record<Frequency, number> };
  services: { title: string; blurb: string; icon: string; from: number; big?: boolean; includes?: string[] }[];
  addOns: { name: string; price: number }[];
  tiers: { name: string; price: number; features: string[]; popular?: boolean }[];
  checklist: Record<string, string[]>;
  reviews: { name: string; location: string; rating: number; text: string; service: string }[];
  faqs: { q: string; a: string }[];
  vetting: { title: string; text: string }[];
  gallery: { id: string; category: "Kitchen" | "Bathroom" | "Living Room" | "Commercial"; title: string; note: string }[];
  rating: { score: string; count: string; source: string };
  stats: { value: string; label: string }[];
  /** Latitude / longitude of the business, used to centre the dotted globe on the home page. */
  mapCenter: { lat: number; lon: number };
  serviceRadius: string;
  /** Leave a field empty ("") to hide it everywhere. */
  social: { instagram: string; facebook: string; google: string; whatsapp: string };
  license: string;
  team: { name: string; role: string; bio: string }[];
}

export const siteConfig: SiteConfig = {
  businessName: "Aurelle Cleaning",
  tagline: "Spotless homes. Calm minds. Guaranteed.",
  phone: "(555) 014-2290", phoneHref: "+15550142290", email: "hello@aurellecleaning.example",
  currency: "$", city: "Austin, TX", region: "Greater Austin", address: "400 Congress Ave, Suite 210, Austin, TX 78701",
  serviceAreas: ["Downtown Austin", "Round Rock", "Cedar Park", "Lakeway", "Pflugerville", "Georgetown", "Westlake", "Bee Cave"],
  hours: [{ days: "Mon – Fri", time: "7:00 am – 7:00 pm" }, { days: "Saturday", time: "8:00 am – 5:00 pm" }, { days: "Sunday", time: "Emergency bookings only" }],
  theme: { brand: "#1A5F8F", brandDark: "#0F3557", accent: "#38BDC8", ink: "#0A1B2A", soft: "#E5EFF3", paper: "#F7FAFB" },
  pricing: {
    base: { standard: 90, deep: 160, moveOut: 190 }, perBedroom: 25, perBathroom: 20,
    frequencyDiscount: { oneTime: 0, weekly: 0.15, biWeekly: 0.1 },
  },
  services: [
    { title: "Recurring House Cleaning", blurb: "The same trusted team, on your schedule, every visit.", icon: "home", from: 90, big: true, includes: ["Same trusted team every visit", "Weekly, bi-weekly or monthly", "Supplies and equipment included"] },
    { title: "Deep Cleaning", blurb: "Baseboards, grout, and every corner reset.", icon: "sparkles", from: 160, includes: ["Baseboards, grout and tile scrubbed", "Inside microwave, appliances detailed", "Dusting from ceiling to floor"] },
    { title: "Move-In / Move-Out", blurb: "Deposit-ready results with an empty-home checklist.", icon: "key", from: 190, includes: ["Inside cabinets, drawers and closets", "Inside oven and fridge", "Deposit-back checklist"] },
    { title: "Office & Commercial", blurb: "After-hours cleaning that keeps teams healthy.", icon: "building", from: 120, big: true, includes: ["After-hours or weekend visits", "Desks, kitchens, restrooms, floors", "Custom scope and monthly invoicing"] },
    { title: "Airbnb Turnover", blurb: "Same-day turns, linens, and restocking.", icon: "bed", from: 80, includes: ["Same-day turnover", "Linens changed and restocked", "Photo report after every stay"] },
    { title: "Post-Construction", blurb: "Dust, residue, and debris cleared for handover.", icon: "hammer", from: 280, includes: ["Dust and residue removed", "Windows, frames and fixtures detailed", "Ready for handover or move-in"] },
  ],
  addOns: [{ name: "Inside Fridge", price: 35 }, { name: "Inside Oven", price: 40 }, { name: "Interior Windows", price: 60 }, { name: "Laundry (wash & fold)", price: 30 }, { name: "Inside Cabinets", price: 45 }],
  tiers: [
    { name: "Standard", price: 90, features: ["Dusting & vacuuming", "Kitchen & bath sanitising", "Floors mopped", "Trash removed"] },
    { name: "Deep", price: 160, popular: true, features: ["Everything in Standard", "Baseboards & door frames", "Grout & tile scrub", "Appliance exteriors detailed"] },
    { name: "Move-Out", price: 190, features: ["Everything in Deep", "Inside cabinets & drawers", "Inside oven & fridge", "Deposit-back guarantee"] },
  ],
  checklist: {
    Kitchen: ["Counters and backsplash sanitised", "Sink and fixtures polished", "Appliance exteriors wiped", "Microwave cleaned inside", "Floors vacuumed and mopped", "Trash and recycling emptied"],
    Bathrooms: ["Toilet disinfected inside and out", "Shower and tub scrubbed", "Mirrors streak-free", "Vanity and sink sanitised", "Floors mopped", "Towels neatly hung"],
    Bedrooms: ["Beds made, linens straightened", "Surfaces dusted", "Floors vacuumed", "Mirrors and glass wiped", "Under-bed vacuumed where reachable", "Trash emptied"],
    "Living Areas": ["Furniture dusted and tidied", "Upholstery vacuumed", "Electronics dusted", "Floors vacuumed and mopped", "Light switches disinfected", "Cobwebs removed"],
  },
  reviews: [
    { name: "Sarah M.", location: "Round Rock", rating: 5, service: "Deep Cleaning", text: "The team arrived on time and left the house looking better than the day we moved in. The attention to detail is unreal." },
    { name: "James T.", location: "Downtown Austin", rating: 5, service: "Office Cleaning", text: "Our office has never been fresher. Quiet, professional, and always consistent. We switched and never looked back." },
    { name: "Priya R.", location: "Cedar Park", rating: 5, service: "Move-Out", text: "Got my full deposit back. They even caught spots the landlord's inspector would have flagged." },
  ],
  faqs: [
    { q: "Are your cleaners insured and background-checked?", a: "Yes. Every cleaner passes a 5-step vetting process and all work is covered by our bonded and insured policy." },
    { q: "Do I need to be home?", a: "No. Many clients give us a door code or key. You will get a message when we arrive and when we finish." },
    { q: "Are your products safe for pets and kids?", a: "We use non-toxic, eco-certified products that are safe for children and pets." },
    { q: "What if I'm not happy with the clean?", a: "Tell us within 24 hours and we will re-clean the areas at no charge." },
    { q: "Do I need to supply anything?", a: "No. We bring all supplies and equipment. Prefer your own products? Just let us know." },
    { q: "How is the price calculated?", a: "Your estimate is based on the service, bedrooms, bathrooms, frequency and any extras. We confirm the final price by email before your clean, and it does not change without your agreement." },
    { q: "How and when do I pay?", a: "You pay after the clean by card or bank transfer. Nothing is charged when you request a booking." },
    { q: "Can I reschedule or cancel?", a: "Yes. Change or cancel up to 24 hours before your appointment at no cost." },
    { q: "Do you offer recurring discounts?", a: "Yes. Weekly cleans save 15% and every-two-weeks cleans save 10%, applied automatically in your estimate." },
    { q: "Do you clean inside ovens, fridges and cabinets?", a: "Yes, as add-ons: inside fridge, oven, cabinets and interior windows. Pick them when you book and the price updates instantly." },
    { q: "Is tipping expected?", a: "Never expected, always appreciated. Tips go directly to the team that cleaned your home." },
  ],
  vetting: [
    { title: "Application review", text: "Experience and references are checked before an interview is offered." },
    { title: "Identity & right-to-work", text: "Government ID and work eligibility are verified." },
    { title: "Criminal background check", text: "A national check is completed before any home visit." },
    { title: "Skills assessment", text: "Candidates clean a test room against our scorecard." },
    { title: "Paid training & shadowing", text: "New cleaners shadow a senior pro before working solo." },
  ],
  gallery: [
    { id: "k1", category: "Kitchen", title: "Greasy range to showroom shine", note: "6 hours, 2 cleaners. Degreased hood, oven, and tile grout." },
    { id: "b1", category: "Bathroom", title: "Hard-water shower reset", note: "Descaled glass and deep-scrubbed grout lines." },
    { id: "l1", category: "Living Room", title: "Pet-hair recovery", note: "Upholstery vacuum, baseboards, and pet-safe floor care." },
    { id: "c1", category: "Commercial", title: "Open-plan office refresh", note: "After-hours clean of 40 desks and a kitchenette." },
    { id: "k2", category: "Kitchen", title: "Move-out kitchen", note: "Inside cabinets, oven, and fridge for a full deposit return." },
    { id: "b2", category: "Bathroom", title: "Master bath sanitisation", note: "Full disinfection with eco-certified products." },
  ],
  rating: { score: "4.9", count: "1,280+", source: "Google & Trustpilot" },
  stats: [{ value: "12,000+", label: "Cleans completed" }, { value: "8 yrs", label: "In business" }, { value: "60+", label: "Vetted cleaners" }, { value: "24 hr", label: "Re-clean guarantee" }],
  mapCenter: { lat: 30.2672, lon: -97.7431 },
  serviceRadius: "35-mile service radius",
  social: { instagram: "https://instagram.com/", facebook: "https://facebook.com/", google: "https://g.page/", whatsapp: "15550142290" },
  license: "Licensed, bonded & insured · Policy no. on request",
  team: [
    { name: "Maria Alvarez", role: "Founder & Head of Quality", bio: "Started Aurelle after a decade in luxury hotel housekeeping." },
    { name: "Daniel Okafor", role: "Operations Manager", bio: "Schedules every team so arrival windows are kept." },
    { name: "Hannah Brooks", role: "Residential Team Lead", bio: "Trains new cleaners and inspects every deep clean." },
    { name: "Luis Moreno", role: "Commercial Team Lead", bio: "Runs after-hours office and Airbnb turnover crews." },
  ],
};
