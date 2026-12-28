/**
 * Facts about Copper + Cloves, in one place.
 *
 * Search engines (Google, Bing) and AI assistants (ChatGPT, Gemini, Perplexity, Claude)
 * read these through the structured data on every page, /llms.txt and /sitemap.xml.
 * If something here changes in real life (a phone number, a new café), change it here.
 */

/** The one address the site is known by. www.copperandcloves.com is treated as a copy of it. */
export const SITE_URL = "https://copperandcloves.com";

const S3 = "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website";

export const brand = {
  name: "Copper + Cloves",
  alternateName: ["Copper and Cloves", "Copper & Cloves", "C+C"],
  legalName: "Copper and Cloves Wellness Pvt Ltd",
  tagline: "Wellness, Made Simple.",
  description:
    "Copper + Cloves is a plant-based wellness brand in Bangalore (Bengaluru), India: three 100% plant-based cafés in Indiranagar, Lavelle Road and Domlur, a weekly healthy meal subscription delivered across the city, The Studio for movement classes and wellness events, a recipe journal and soon a range of pantry staples.",
  logo: `${SITE_URL}/logo-icon.png`,
  logoWide: `${S3}/logo-horizontal.png`,
  shareImage: `${S3}/og-image.png`,
  email: "hello@copperandcloves.com",
  studioEmail: "thestudio@copperandcloves.com",
  /** WhatsApp line for the meal subscription */
  subscriptionWhatsApp: "+91-9008454373",
  instagram: "https://www.instagram.com/copperandcloves/",
  whatsappCommunity: "https://chat.whatsapp.com/FMu0HIKYBhyHqOI1qzkbQz",
  studioSite: "https://www.thestudiobycopperandcloves.in/",
  founder: {
    name: "Sarah Nicole Edwards",
    jobTitle: "Founder & Certified Health Coach",
  },
  registeredAddress: {
    streetAddress:
      "503/504 5th floor, Saket Callipolis, Varthur Hobli, Doddakannelli Sarjapur Main Road",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560035",
    addressCountry: "IN",
  },
} as const;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export type DayOfWeek = (typeof DAYS)[number];

/** Every day from `from` to `to`, e.g. days("Tuesday", "Sunday") */
const days = (from: DayOfWeek, to: DayOfWeek = from): DayOfWeek[] =>
  DAYS.slice(DAYS.indexOf(from), DAYS.indexOf(to) + 1);

export interface OpeningPeriod {
  days: DayOfWeek[];
  /** 24-hour "HH:MM" */
  opens: string;
  closes: string;
}

export interface Cafe {
  /** Used in links like /cafes#indiranagar */
  id: string;
  name: string;
  /** How the café is named on the site's own pages, e.g. "Domlur / The Studio" */
  shortName: string;
  area: string;
  streetAddress: string;
  postalCode: string;
  telephone: string;
  /** Exact pin from the café's Google Maps listing */
  geo: { latitude: number; longitude: number };
  mapsUrl: string;
  image: string;
  amenities: string[];
  petFriendly: boolean;
  /**
   * Opening hours, confirmed by Sarah on 13 Dec 2026. The one place to change them:
   * the Our Cafés cards and FAQ, the Contact page, Google's structured data and
   * /llms.txt all read from here.
   */
  hours: OpeningPeriod[];
}

/** "09:30" → "9:30am", "22:00" → "10:00pm" */
function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${h >= 12 ? "pm" : "am"}`;
}

/** The hours as the site shows them, one line per period, e.g. "Tuesday – Sunday: 9:30am – 10:00pm" */
export function hoursLines(cafe: Cafe): string[] {
  return cafe.hours.map(({ days: d, opens, closes }) => {
    const dayLabel = d.length === 1 ? d[0] : `${d[0]} – ${d[d.length - 1]}`;
    return `${dayLabel}: ${formatTime(opens)} – ${formatTime(closes)}`;
  });
}

export const cafes: Cafe[] = [
  {
    id: "indiranagar",
    name: "Copper + Cloves Indiranagar",
    shortName: "Indiranagar",
    area: "Indiranagar",
    streetAddress: "549A, 9th A Main Rd, Hoysala Nagar, Indiranagar",
    postalCode: "560038",
    telephone: "+91-8904293030",
    geo: { latitude: 12.9777487, longitude: 77.6372497 },
    mapsUrl: "https://maps.app.goo.gl/HxsBbogFjbZVSEpK7",
    image: `${S3}/c_c_cafe_4_.jpg`,
    amenities: ["Dine-in", "Takeaway", "Garden seating", "Indoor seating", "Bookstore (Champaca)", "Boutique shopping", "Pet friendly", "Weekday co-working room", "Valet parking (Tuesday to Sunday)"],
    petFriendly: true,
    hours: [
      { days: days("Monday"), opens: "12:00", closes: "22:00" },
      { days: days("Tuesday", "Sunday"), opens: "09:30", closes: "22:00" },
    ],
  },
  {
    id: "lavelle-road",
    name: "Copper + Cloves Lavelle Road",
    shortName: "Lavelle Road",
    area: "Lavelle Road",
    streetAddress: "4, Walton Rd, Good Earth, off Lavelle Road, Ashok Nagar",
    postalCode: "560001",
    telephone: "+91-8792194527",
    geo: { latitude: 12.9716395, longitude: 77.5978823 },
    mapsUrl: "https://maps.app.goo.gl/uYJyXegy1MTPichcA",
    image: `${S3}/raj_11_of_23_.jpg`,
    amenities: ["Dine-in", "Takeaway", "Garden seating", "Indoor seating", "Boutique shopping", "Pet friendly", "Free Wi-Fi"],
    petFriendly: true,
    hours: [{ days: days("Monday", "Sunday"), opens: "09:00", closes: "20:00" }],
  },
  {
    id: "domlur",
    name: "Copper + Cloves Domlur / The Studio",
    shortName: "Domlur / The Studio",
    area: "Domlur",
    streetAddress: "4th Floor, 167, 2nd Stage, 2nd Cross, Shankarnag Rd, Domlur",
    postalCode: "560071",
    telephone: "+91-9008426703",
    geo: { latitude: 12.9639148, longitude: 77.6384238 },
    mapsUrl: "https://maps.app.goo.gl/DQs1BRv2DzSW1uN59",
    image: `${S3}/A7406794_1_.jpg`,
    amenities: ["Dine-in", "Takeaway", "Movement studio", "Co-working passes", "Free Wi-Fi", "Natural light", "Solo friendly"],
    petFriendly: false,
    hours: [
      { days: days("Monday", "Saturday"), opens: "07:30", closes: "20:00" },
      { days: days("Sunday"), opens: "07:30", closes: "17:30" },
    ],
  },
];

export const cafeById = (id: string): Cafe => {
  const cafe = cafes.find((c) => c.id === id);
  if (!cafe) throw new Error(`Unknown café id "${id}"`);
  return cafe;
};

/** The meal subscription's credit packs, as shown on /subscription. Prices exclude delivery. */
export const subscriptionPlans = [
  { name: "Weekday Essentials", credits: 20, price: 7999 },
  { name: "Everyday Balance", credits: 30, price: 11499 },
  { name: "Daily Nourishment", credits: 40, price: 14399 },
  { name: "Fully Nourished", credits: 60, price: 20999 },
] as const;

export const trialPack = { name: "Trial Pack", meals: 3, price: 999 } as const;

/** Every page of the site, for the sitemap and llms.txt (journal posts are added from journal.ts). */
export const mainPages = [
  { path: "/", title: "Home", summary: "Who we are and everything Copper + Cloves does." },
  { path: "/cafes", title: "Our Cafés", summary: "Our three plant-based cafés in Indiranagar, Lavelle Road and Domlur: addresses, phone numbers, community events and visitor FAQs (parking, laptops, pets, reservations, dietary needs)." },
  { path: "/subscription", title: "Meal Subscription", summary: "Weekly plant-based meal subscription delivered across Bangalore: how the credit system works, prices, the ₹999 trial pack and FAQs." },
  { path: "/blog", title: "The Journal", summary: "Plant-based recipes and articles on nutrition, mindful eating and everyday habits." },
  { path: "/careers", title: "Careers", summary: "Working at Copper + Cloves: culture, benefits and how to apply." },
  { path: "/contact", title: "Contact", summary: "Phone numbers, email addresses, catering and event-space enquiries." },
] as const;

/** Pages in the sitemap that /llms.txt doesn't describe yet. To add one there, move it into mainPages. */
export const sitemapOnlyPages = [{ path: "/host-an-event" }] as const;
