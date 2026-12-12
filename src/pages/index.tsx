import { SEO } from "@/components/SEO";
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
        title="Copper + Cloves | Premium Plant-Based Wellness Cafes in Bangalore"
        description="Premium plant-based cafes designed with your wellness in mind. Hyper-local meal subscriptions and artisanal products across Bangalore."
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
