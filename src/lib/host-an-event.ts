/**
 * Facts for /host-an-event (hiring The Studio in Domlur), in one place.
 * The page and its structured data for Google and AI assistants both read from here,
 * so a price or an answer changed here changes everywhere.
 */
import { ORG_ID, faqNode, url, type Node, type QA } from "./schema";
import { brand, cafeById } from "./site";

const S3 = "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website";

export const HOST_PATH = "/host-an-event";

/** Opens WhatsApp with a message that asks for the date, guests and occasion */
export const hostWhatsAppUrl =
  "https://wa.me/919008426703?text=Hi%2C%20I%27d%20like%20to%20host%20an%20event%20at%20the%20Studio.%20Date%20and%20timings%3A%20%0AGuests%3A%20%0AOccasion%3A%20";

export const studioPhone = { display: "90084 26703", tel: "+919008426703" };

export const studioAddress =
  "4th Floor, 167, 2nd Stage, 2nd Cross, Shankarnag Rd, Domlur, Bengaluru, Karnataka 560071";

/** The same Google Maps link as the Domlur card on /cafes */
export const studioMapsUrl = cafeById("domlur").mapsUrl;

/** Space hire per hour, plus GST */
export const spaceRates = [
  { days: "Monday to Friday", price: 3000 },
  { days: "Saturday and Sunday", price: 5000 },
] as const;

/** Food per head, plus GST */
export const foodRates = [
  { name: "Snack menus", label: "from", price: 600 },
  { name: "Dinner menus", label: "up to", price: 1200 },
] as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * Photos of events in the Studio room in Domlur, all already used elsewhere on the site.
 * No empty rooms and no photos from the other cafés.
 */
export const hostPhotos = {
  hero: {
    src: `${S3}/BAG09529.jpg`,
    alt: "A crochet circle on floor cushions at The Studio in Domlur",
  },
  space: {
    src: `${S3}/studio-general/Mat_Pilates_by_Physique_57.jpg`,
    alt: "A mat Pilates session filling the light, plant-filled Studio",
  },
  gallery: [
    { src: `${S3}/studio-events/BAG09564.jpg`, alt: "Guests playing card games at a social in the Studio" },
    { src: `${S3}/studio-events/BAG09544_1_.jpg`, alt: "A crochet workshop on the Studio floor" },
    { src: `${S3}/studio-events/C1425T01_2_.jpg`, alt: "A strength class with kettlebells in the Studio" },
  ],
} as const;

/** The "Questions" section, word for word as on the page */
export const hostFaq: QA[] = [
  {
    question: "Can I hire the space by the hour?",
    answer: "Yes. It is ₹3,000 an hour Monday to Friday and ₹5,000 an hour at weekends, plus GST.",
  },
  {
    question: "How many people fit?",
    answer: "50 to 60 standing, up to 25 seated on rented chairs, or up to 12 for a sit-down meal.",
  },
  {
    question: "Can you do the food?",
    answer:
      "Yes. Copper + Cloves makes it, and it is all plant-based. Snack menus start at ₹600 a head and dinner menus go up to ₹1,200 a head, plus GST.",
  },
  {
    question: "How late can we stay?",
    answer: "Loud music ends by 10 pm and events finish by 11 pm.",
  },
  {
    question: "Is there a lift and parking?",
    answer: "There is a lift to the 4th floor. Parking is on the street.",
  },
];

/** Structured data: the Studio as an event venue, its hourly prices and the questions */
export function hostEventNodes(): Node[] {
  const page = url(HOST_PATH);
  const domlur = cafeById("domlur");
  return [
    {
      "@type": "EventVenue",
      "@id": `${page}#venue`,
      name: "The Studio by Copper + Cloves",
      description:
        "A light-filled, plant-filled studio in Domlur, next to Indiranagar, Bangalore, with a plant-based kitchen next door. For hire by the hour for birthdays, bachelorettes, workshops, team days and shoots.",
      url: page,
      image: [hostPhotos.hero.src, hostPhotos.space.src, ...hostPhotos.gallery.map((p) => p.src)],
      telephone: domlur.telephone,
      email: brand.studioEmail,
      address: {
        "@type": "PostalAddress",
        streetAddress: domlur.streetAddress,
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: domlur.postalCode,
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", ...domlur.geo },
      hasMap: studioMapsUrl,
      maximumAttendeeCapacity: 60,
      amenityFeature: [
        "Air conditioning",
        "Washroom",
        "Shower",
        "Changing room",
        "Lift",
        "Bluetooth speaker",
        "Floor cushions",
        "Yoga mats",
      ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    },
    {
      "@type": "Service",
      "@id": `${page}#service`,
      name: "Event space hire at The Studio, Domlur",
      serviceType: "Event space hire",
      url: page,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
      offers: spaceRates.map((r) => ({
        "@type": "Offer",
        name: `Studio hire, ${r.days}`,
        url: page,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: r.price,
          priceCurrency: "INR",
          unitCode: "HUR",
          unitText: "hour",
          valueAddedTaxIncluded: false,
        },
        availability: "https://schema.org/InStock",
      })),
    },
    faqNode(HOST_PATH, hostFaq),
  ];
}
