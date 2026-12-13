import type { QA } from "./schema";
import { cafes, hoursLines } from "./site";

/**
 * The "Plan your visit" FAQ on /cafes, as plain text for Google and AI assistants.
 * Same wording as the page: if you change an answer there, change it here too.
 * The opening hours come from src/lib/site.ts, like the page's.
 */
export const cafesFaq: QA[] = [
  {
    question: "What are your opening hours?",
    answer: [
      "Our cafés each have slightly different opening hours, so we've listed them below.",
      ...cafes.map((c) => `${c.shortName}: ${hoursLines(c).join("; ")}.`),
    ].join(" "),
  },
  {
    question: "Is there parking?",
    answer:
      "Indiranagar: We offer valet parking from Tuesday to Sunday. On Mondays, there's street parking along 9th A Main, where we're located, and it's usually easy to find a spot. We're also just a two-minute walk from Indiranagar Metro Station, so the Metro is an easy option too. " +
      "Lavelle Road: Parking around Lavelle Road is limited. We usually recommend parking at UB City, which is just a three-minute walk away. We're also hoping to introduce valet parking in the future. " +
      "Domlur / The Studio: Domlur is a quieter neighbourhood, and you'll usually find street parking in the surrounding lanes.",
  },
  {
    question: "Can I work from the café?",
    answer:
      "Domlur / The Studio: Absolutely. Domlur is our most work-friendly café, with plenty of natural light, free Wi-Fi and lots of plug points. We also offer half-day and full-day co-working passes. If you're looking to balance work with wellbeing, you can even join a class at The Studio before or after your workday. " +
      "Indiranagar: During the week, we have a dedicated co-working room where laptops are welcome. Our garden and main café are laptop-free spaces on weekdays, creating a calmer atmosphere for everyone. At weekends, we don't accommodate co-working anywhere in the café—we'd much rather you came to slow down, enjoy brunch and spend time with friends. " +
      "Lavelle Road: Laptops are welcome at our indoor tables on weekdays, with free Wi-Fi and plug points available along the high bar. Our garden is always a laptop-free space, and we don't offer co-working on weekends.",
  },
  {
    question: "Where can I order Copper + Cloves for delivery?",
    answer:
      "If you're in Bangalore, you can order your favourite Copper + Cloves dishes through Swiggy or Zomato. Everything is prepared fresh in small batches in our kitchen before it's delivered to your door.",
  },
  {
    question: "Do you take reservations?",
    answer:
      "We're a walk-in café, so we don't take bookings. If there's a wait, we'll add your name to our waitlist. In the meantime, grab a coffee, browse the bookstore or our partner stores, or simply relax—we'll let you know as soon as your table is ready.",
  },
  {
    question: "Are your cafés pet friendly?",
    answer:
      "Yes! Dogs are welcome at our Indiranagar and Lavelle Road cafés, and we even have a menu created especially for them. Unfortunately, the Studio/Domlur is not pet-friendly.",
  },
  {
    question: "Do you have vegan and gluten-free options?",
    answer:
      "Everything on our menu is 100% plant-based, with plenty of gluten-free options available including gluten-free bread (it's seeded and very delicious) as a chargeable substitute. If you have other allergies or dietary requirements, just let our team know and we'll be happy to help.",
  },
];
