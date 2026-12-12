/**
 * Words and photos for the home page's hero and Our Purpose section.
 * The words are exactly those of the earlier home page: the redesign changed
 * how they are shown, not what they say.
 */

const S3 = "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website";

export const hero = {
  headline: "Wellness, Made Simple.",
  questionLead: "Copper + Cloves is built around one simple question:",
  question: "What helps people live well, consistently?",
  body: "From cafés and meal subscriptions to community events and everyday products, everything we create is designed to make healthy living a little easier.",
  primary: { label: "Explore Our Cafés", href: "/cafes" },
  secondary: { label: "Start Meal Subscription", href: "/subscription" },
};

export const purpose = {
  eyebrow: "Our Purpose",
  belief: "We believe we're all looking for the same thing.",
  answer: "To feel nourished.",
  answerMore: "Not just by the food we eat, but by the way we live.",
  tension: "Healthy living has become far more complicated than it needs to be.",
  // Split so the noise ("conflicting advice", ...) can be crossed out phrase by phrase.
  noise: [
    { text: "We're surrounded by " },
    { text: "conflicting advice", noise: true },
    { text: ", " },
    { text: "wellness trends", noise: true },
    { text: " and " },
    { text: "endless trackers", noise: true },
    { text: " promising to " },
    { text: "optimise every part of our lives", noise: true },
    { text: "." },
  ] as { text: string; noise?: boolean }[],
  simpler: "We think there's a simpler way.",
  nourishTitle: "These are the things that nourish us.",
  closing: "That's what we're building at Copper + Cloves.",
};

export type Nourisher = {
  text: string;
  src: string;
  alt: string;
  /** CSS object-position for the crop. */
  position?: string;
};

/** The sum in Our Purpose: the five things that nourish us, a photo each. */
export const nourishers: Nourisher[] = [
  {
    text: "Nourishing food.",
    src: `${S3}/Sarah_C_C_Subscription_Photoshoot_May_2024-12_1_.jpg`,
    alt: "Hands holding a colourful Copper + Cloves bowl",
    position: "center 45%",
  },
  {
    text: "Movement you enjoy.",
    src: `${S3}/landing/eco-studio-yoga-class.jpg`,
    alt: "A teacher adjusting a student in downward dog during a yoga class at The Studio",
    position: "center 40%",
  },
  {
    // the hero already shows the garden table, so the sum has a different outdoor moment
    text: "Time outdoors.",
    src: `${S3}/c_c_cafe_4_.jpg`,
    alt: "The Copper + Cloves café front, framed by tall plants",
    position: "center 60%",
  },
  {
    text: "Conversations around the table.",
    src: `${S3}/hero-image/IMG_25612023Raj_Kashyap.JPG`,
    alt: "Friends talking over coffee in the Indiranagar courtyard",
    position: "center 40%",
  },
  {
    text: "A strong community.",
    src: `${S3}/Indiranagar-events/IMG_3706.jpeg`,
    alt: "A circle of guests at a community event in the Indiranagar courtyard",
    position: "center 45%",
  },
];

/**
 * The hero: the moments the plus adds, one after another in the capsule.
 * They repeat the sum's photos as little as we can; the yoga photo is the only one we
 * have, so a running photo would let the two differ.
 */
export const heroCycle: Nourisher[] = [
  {
    text: "Nourishing food.",
    src: `${S3}/IMG_5274.jpeg`,
    alt: "A café table full of food: a green juice, a hummus plate and colourful bowls",
    position: "center 50%",
  },
  { text: "Movement you enjoy.", src: nourishers[1].src, alt: nourishers[1].alt, position: "center 40%" },
  {
    text: "Time outdoors.",
    src: `${S3}/landing/garden-table.jpg`,
    alt: "Two friends at a wooden table in a leafy garden",
    position: "center 45%",
  },
  {
    text: "Conversations around the table.",
    src: `${S3}/landing/sharing-bowls.jpg`,
    alt: "Three friends sharing bowls and laughing on floor cushions",
    position: "center 45%",
  },
  {
    text: "A strong community.",
    src: `${S3}/BAG00673.jpg`,
    alt: "Guests playing Scrabble at a Copper + Cloves community evening",
    position: "center 55%",
  },
];

/**
 * The header's COPPER + CLOVES wordmark (oat, from the brand kit) cut into three pieces at the
 * gaps either side of the plus, so the plus can move on its own. All pieces are 120 px tall.
 */
export const wordmark = {
  copper: { src: `${S3}/brand/wordmark-oat-copper.png`, width: 743 },
  plus: { src: `${S3}/brand/wordmark-copper-plus.png`, width: 120 }, // oat version: wordmark-oat-plus.png
  cloves: { src: `${S3}/brand/wordmark-oat-cloves.png`, width: 725 },
  height: 120,
  plusCentre: "50% 49%", // where the plus sits in its piece, to turn it on the spot
};
