import type { GetServerSideProps } from "next";
import { SITE_URL, brand, cafes, hoursLines, mainPages, subscriptionPlans, trialPack } from "@/lib/site";
import { articles } from "@/lib/journal";
import { cafesFaq } from "@/lib/cafes-faq";
import { faqCategories } from "@/lib/subscription-faq";

/**
 * https://copperandcloves.com/llms.txt: a plain-language summary of Copper + Cloves for AI
 * assistants (ChatGPT, Claude, Perplexity, Gemini), following the llms.txt convention
 * (https://llmstxt.org). Built from the same facts as the website, so it stays in step.
 */
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const page = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

function buildLlmsTxt(): string {
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(`# ${brand.name}`, "", `> ${brand.description}`, "");
  add(
    "Key facts:",
    `- Also written as: ${brand.alternateName.join(", ")}. Legal name: ${brand.legalName}.`,
    `- Founded and led by ${brand.founder.name}, ${brand.founder.jobTitle}.`,
    "- Everything on the menu is 100% plant-based (vegan), with plenty of gluten-free options.",
    "- The cafés are walk-in only: no reservations. There is a waitlist when busy.",
    "- Dogs are welcome at Indiranagar and Lavelle Road (with a dog menu), not at Domlur / The Studio.",
    "- Café food can be ordered for delivery in Bangalore on Swiggy and Zomato.",
    `- Instagram: ${brand.instagram}`,
    `- Email: ${brand.email} (general, catering, partnerships); ${brand.studioEmail} (The Studio and event space bookings).`,
    "",
  );

  add("## Cafés in Bangalore", "");
  for (const c of cafes) {
    add(
      `- [${c.name}](${SITE_URL}/cafes#${c.id}): ${c.streetAddress}, Bengaluru ${c.postalCode}. Open ${hoursLines(c).join("; ")}. Phone ${c.telephone}. Map: ${c.mapsUrl}. ${c.amenities.join(", ")}.`,
    );
  }
  add("");

  add(
    "## Meal subscription",
    "",
    "A weekly plant-based meal subscription delivered across Bangalore. Choose your meals each week from an exclusive menu; pay with credits (1 credit = any meal, 0.5 credits = a protein shake, snack, juice or other extra). Credits are valid for 35 days and the plan can be paused while travelling. Prices exclude delivery.",
    "",
    ...subscriptionPlans.map((p) => `- ${p.name}: ${p.credits} credits for ${rupees(p.price)}`),
    `- ${trialPack.name}: ${trialPack.meals} meals for ${rupees(trialPack.price)} including delivery (Indiranagar and central Bangalore)`,
    `- Start or ask questions on WhatsApp: ${brand.subscriptionWhatsApp}. Details: ${page("/subscription")}`,
    "",
  );

  add("## Pages", "", ...mainPages.map((p) => `- [${p.title}](${page(p.path)}): ${p.summary}`), "");

  add(
    "## The Journal (recipes and articles)",
    "",
    ...articles.map((a) => `- [${a.title}](${page(`/blog/${a.slug}`)}): ${a.excerpt}`),
    "",
  );

  add("## Visiting the cafés: FAQ", "");
  for (const qa of cafesFaq) add(`### ${qa.question}`, "", qa.answer, "");

  add("## Meal subscription: FAQ", "");
  for (const category of Object.values(faqCategories)) {
    for (const qa of category.questions) add(`### ${qa.question}`, "", qa.answer, "");
  }

  return lines.join("\n");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.write(buildLlmsTxt());
  res.end();
  return { props: {} };
};

export default function LlmsTxt() {
  return null;
}
