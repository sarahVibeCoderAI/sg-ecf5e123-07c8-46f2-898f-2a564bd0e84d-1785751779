/**
 * Structured data (schema.org JSON-LD): the machine-readable description of each page that
 * Google, Bing and AI assistants use to understand who Copper + Cloves is, where the cafés are,
 * what the subscription costs and what is in each recipe.
 *
 * Every page carries the website, the organisation and its founder; pages add their own parts
 * (cafés, FAQs, the subscription, recipes). Check any page at https://validator.schema.org
 * or https://search.google.com/test/rich-results.
 */
import { SITE_URL, brand, cafes, subscriptionPlans, trialPack, type Cafe } from "./site";

export type Node = Record<string, unknown>;

export const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

export const url = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const cafeId = (c: Cafe) => `${SITE_URL}/cafes#${c.id}`;

/** The parts every page carries */
export function baseNodes(): Node[] {
  return [
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: url("/"),
      name: brand.name,
      alternateName: brand.alternateName,
      description: brand.description,
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: brand.name,
      alternateName: brand.alternateName,
      legalName: brand.legalName,
      slogan: brand.tagline,
      description: brand.description,
      url: url("/"),
      logo: { "@type": "ImageObject", url: brand.logo, width: 1920, height: 1920 },
      image: brand.shareImage,
      email: brand.email,
      founder: { "@id": FOUNDER_ID },
      address: { "@type": "PostalAddress", ...brand.registeredAddress },
      areaServed: { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
      knowsAbout: [
        "Plant-based food",
        "Vegan cafés",
        "Healthy meal subscription",
        "Healthy food delivery in Bangalore",
        "Wellness",
        "Mindful eating",
        "Movement classes",
      ],
      department: cafes.map((c) => ({ "@id": cafeId(c) })),
      contactPoint: [
        { "@type": "ContactPoint", contactType: "customer service", email: brand.email, areaServed: "IN", availableLanguage: "English" },
        { "@type": "ContactPoint", contactType: "sales", name: "Meal subscription (WhatsApp)", telephone: brand.subscriptionWhatsApp, areaServed: "IN" },
        { "@type": "ContactPoint", contactType: "event space bookings", name: "The Studio and event space bookings", email: brand.studioEmail, areaServed: "IN" },
      ],
      sameAs: [brand.instagram, brand.studioSite],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: brand.founder.name,
      jobTitle: brand.founder.jobTitle,
      worksFor: { "@id": ORG_ID },
    },
  ];
}

/** The three cafés as local businesses (shown in Google Maps-style results and AI answers) */
export function cafeNodes(): Node[] {
  return cafes.map((c) => ({
    "@type": "CafeOrCoffeeShop",
    "@id": cafeId(c),
    name: c.name,
    description: `${brand.name}'s 100% plant-based café in ${c.area}, Bangalore.`,
    url: `${url("/cafes")}#${c.id}`,
    image: c.image,
    telephone: c.telephone,
    email: brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.streetAddress,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: c.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...c.geo },
    hasMap: c.mapsUrl,
    servesCuisine: ["Plant-based", "Vegan", "Healthy", "Café"],
    acceptsReservations: false,
    amenityFeature: c.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    openingHoursSpecification: c.hours.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens,
      closes,
    })),
    parentOrganization: { "@id": ORG_ID },
  }));
}

export interface QA {
  question: string;
  answer: string;
}

export function faqNode(path: string, qas: QA[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${url(path)}#faq`,
    url: url(path),
    mainEntity: qas.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  };
}

export function breadcrumbNode(trail: { name: string; path: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: url(t.path) })),
  };
}

/** The meal subscription with its prices */
export function subscriptionNode(): Node {
  const page = url("/subscription");
  return {
    "@type": "Service",
    "@id": `${page}#service`,
    name: `${brand.name} Meal Subscription`,
    serviceType: "Plant-based meal subscription with delivery",
    description:
      "A weekly, 100% plant-based meal subscription in Bangalore. Every week you choose from an exclusive menu of seasonal meals (warm bowls, salads, smoothie bowls, sourdough bowls), snacks, juices and protein shakes, delivered at a time and address that suits you. Pay with credits: 1 credit = any meal, 0.5 credits = a protein shake, snack, juice or other nourishing extra. Credits are valid for 35 days and the subscription can be paused while travelling.",
    url: page,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
    offers: [
      ...subscriptionPlans.map((p) => ({
        "@type": "Offer",
        name: `${p.name}: ${p.credits} credits`,
        price: p.price,
        priceCurrency: "INR",
        description: `${p.credits} meal credits, valid for 35 days. Delivery charged separately.`,
        url: page,
      })),
      {
        "@type": "Offer",
        name: `${trialPack.name}: ${trialPack.meals} meals`,
        price: trialPack.price,
        priceCurrency: "INR",
        description: "Three meals including delivery, to try the food, portion sizes and service before choosing a credit package. Available in Indiranagar and central Bangalore (CBD).",
        url: page,
      },
    ],
  };
}
