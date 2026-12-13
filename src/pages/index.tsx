import { SEO } from "@/components/SEO";
import { cafeNodes } from "@/lib/schema";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePurpose } from "@/components/home/HomePurpose";
import { HomeRest } from "@/components/home/HomeRest";
import { MotionConfig } from "framer-motion";

export default function Home() {
  return (
    // Visitors who ask their device for less motion get the page without the movement
    <MotionConfig reducedMotion="user">
      <SEO
        title="Copper + Cloves | Plant-Based Cafés & Meal Subscription, Bangalore"
        description="100% plant-based cafés in Indiranagar, Lavelle Road and Domlur, plus a healthy weekly meal subscription delivered across Bangalore. Wellness, made simple."
        jsonLd={cafeNodes()}
      />
      <Navigation />
      <main className="min-h-screen">
        <HomeHero />
        <HomePurpose />
        <HomeRest />
      </main>
      <Footer />
    </MotionConfig>
  );
}
