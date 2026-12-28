import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Heart, BookOpen } from "lucide-react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Input } from "@/components/ui/input";
import { Plus } from "@/components/Plus";

const S3 = "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website";

type EcosystemItem = {
  tag: string;
  title: string;
  text: string;
  note?: string;
  /** No link yet for parts that are coming soon. */
  href?: string;
  external?: boolean;
  src: string;
  alt: string;
  position?: string;
};

// One photo per part, none repeated elsewhere on the home page.
const ecosystem: EcosystemItem[] = [
  {
    tag: "Gather",
    title: "Cafés",
    text: "Beautiful spaces designed for everyday nourishment.",
    href: "/cafes",
    src: `${S3}/c_c_cafe_42_.jpg`,
    alt: "Tacos, salads and fresh juice shared at a café table in the Indiranagar courtyard",
    position: "center 55%",
  },
  {
    tag: "Nourish Every Day",
    title: "Meal Subscription",
    text: "Healthy eating on autopilot.",
    href: "/subscription",
    src: `${S3}/landing/eco-meal-subscription.jpg`,
    alt: "A Copper + Cloves meal box lifted out of a net bag",
    position: "center 55%",
  },
  {
    tag: "Nourish Your Body",
    title: "The Studio",
    text: "Movement, breathwork and recovery.",
    href: "https://www.thestudiobycopperandcloves.in/",
    external: true,
    src: `${S3}/studio-events/C1425T01_2_.jpg`,
    alt: "A smiling strength class with kettlebells at The Studio",
    position: "center 20%",
  },
  {
    tag: "Connect",
    title: "Community",
    text: "Events that bring people together.",
    href: "https://urbanaut.app/about-copperandcloves",
    external: true,
    src: `${S3}/landing/eco-community-lavelle-event.jpg`,
    alt: "Guests talking at an event in the Lavelle Road courtyard",
    position: "center 55%",
  },
  {
    tag: "Read",
    title: "Recipes & Journal",
    text: "Simple recipes, mindful eating and practical wellness advice.",
    href: "/blog",
    src: `${S3}/landing/eco-journal-beetroot-salad.jpg`,
    alt: "Roasted beetroot, orange and coconut salad",
  },
  {
    tag: "Nourish at Home",
    title: "Our Products",
    text: "Pantry essentials you'll use every day.",
    note: "Granola. Dressings. Seed toppers.",
    src: `${S3}/A7406782_2_.jpg`,
    alt: "Jars of chia pudding with a platter of energy balls and brownies",
  },
];

function EcosystemCard({ item }: { item: EcosystemItem }) {
  const inside = (
    <>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: item.position }}
      />
      {/* Kale, not black, so the words sit on the brand colour */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(48,88,83,0.96)_0%,rgba(48,88,83,0.72)_38%,rgba(48,88,83,0)_72%)]" />
      {item.href && (
        // The plus from the logo: each part is something you add to your life
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-brand-oat/90 text-brand-kale transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-copper">
          <Plus className="h-4 w-4" strokeWidth={1.8} />
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 text-brand-oat">
        <span className="inline-block rounded-full border border-brand-oat/50 px-2.5 py-0.5 text-xs font-medium">{item.tag}</span>
        <h3 className="font-display text-2xl font-normal">{item.title}</h3>
        <p className="text-sm leading-relaxed text-brand-oat/90 lg:text-base">{item.text}</p>
        {item.note && <p className="text-sm italic text-brand-oat/80">{item.note}</p>}
      </div>
    </>
  );
  const frame = "group relative block aspect-[16/10] overflow-hidden rounded-xl sm:aspect-square lg:aspect-[6/5]";
  if (!item.href) return <div className={frame}>{inside}</div>;
  if (item.external)
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={frame}>
        {inside}
      </a>
    );
  return (
    <Link href={item.href} className={frame}>
      {inside}
    </Link>
  );
}

/**
 * Everything on the home page below "Our Purpose": ecosystem, food, community,
 * Studio, products and journal.
 */
export function HomeRest() {
  return (
    <>
    {/* Our Ecosystem: each part of Copper + Cloves, on a photo of it */}
    <section className="py-12 lg:py-16 bg-background">
      <div className="container max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-5xl font-light mb-4">
            Our Ecosystem
          </h2>
          <p className="text-lg lg:text-xl text-foreground/80">
            Everything we create is designed to make healthy living a little easier.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {ecosystem.map((item) => (
            <EcosystemCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>

    {/* Food Made Properly */}
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-y-8 lg:gap-16 items-start">
          {/* Text Content.
              Laptop: the whole text column stays put while the photos scroll.
              Phone and tablet (one column): only the heading stays put, just under the
              menu, while the photos scroll beneath it. "contents" lets the heading stick
              for the length of the whole section, not just the length of the text. */}
          <div className="contents lg:block lg:space-y-8 lg:sticky lg:top-[120px] lg:self-start lg:z-10">
            <h2
              className="sticky top-[65px] z-10 -my-3 bg-background py-3 font-display font-light lg:static lg:my-0 lg:bg-transparent lg:py-0"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)' }}
            >
              Food Made Properly
            </h2>
            <p className="text-lg lg:text-xl text-foreground/80 leading-relaxed">
              We believe healthy food should be every bit as satisfying as it is nourishing.
            </p>
            <p className="text-base lg:text-lg text-foreground/70 leading-relaxed">
              Everything is made from scratch using seasonal ingredients, with recipes inspired by cafés around the world and flavours you'll genuinely look forward to eating.
            </p>
            
            <p className="text-base lg:text-lg text-foreground/70 leading-relaxed pt-6">
              Whether you're joining us for brunch or picking up lunch on the go, our food is designed to leave you feeling good long after you've finished eating.
            </p>
          </div>

          {/* Editorial Photo Collage */}
          <div className="mt-8 grid grid-cols-6 gap-4 lg:mt-0">
            {/* Row 1 */}
            <div className="col-span-4 aspect-[4/3] relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Cafe-15.jpg"
                alt="Fresh prepared food"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-2 aspect-square relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/C_C_-_B-158.jpg"
                alt="Cafe detail"
                fill
                className="object-cover"
              />
            </div>

            {/* Row 2 */}
            <div className="col-span-3 aspect-[3/4] relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/BAG08771.jpg"
                alt="Colorful bowl"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-3 aspect-[3/4] relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/CCa-3.jpg"
                alt="Fresh ingredients"
                fill
                className="object-cover"
              />
            </div>

            {/* Row 3 */}
            <div className="col-span-2 aspect-square relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/BAG08143.jpg"
                alt="Plated meal"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-4 aspect-[4/3] relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/CANDCTOW_15_10-39.JPG"
                alt="Cafe atmosphere"
                fill
                className="object-cover"
              />
            </div>

            {/* Row 4 */}
            <div className="col-span-3 aspect-square relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/BAG08132.jpg"
                alt="Fresh bowl"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-3 aspect-square relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/C-C_Cafe-20.jpg"
                alt="Cafe interior"
                fill
                className="object-cover"
              />
            </div>

            {/* Row 5 */}
            <div className="col-span-6 aspect-[5/2] relative rounded-lg overflow-hidden">
              <Image
                src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/BAG08141.jpg"
                alt="Beautiful spread"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 5000,
                }) as any,
              ]}
              className="w-full"
            >
              <CarouselContent>
                {/* Photos from community events at The Studio, Domlur */}
                {[
                  { src: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/A7406794_1_.jpg", alt: "Guests inside The Studio in Domlur" },
                  { src: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG09544_1_.jpg", alt: "Crochet workshop at The Studio" },
                  { src: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG09564.jpg", alt: "Card games at a Studio social" },
                  { src: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG02912.jpg", alt: "Guests chatting at The Studio", position: "center 30%" },
                  { src: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/BAG09529.jpg", alt: "Crochet circle at The Studio" },
                ].map((photo) => (
                  <CarouselItem key={photo.src}>
                    {/* "relative" is required: the fill image positions itself against this frame */}
                    <div className="relative aspect-[3/2] overflow-hidden rounded-xl shadow-2xl">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover"
                        style={{ objectPosition: photo.position }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
          <div className="space-y-6 lg:pl-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-sage/10 border border-sage/20">
              <Heart className="h-4 w-4 text-sage" />
              <span className="text-sm font-medium text-sage uppercase tracking-wide">Community Events</span>
            </div>
            <h2 className="font-display text-3xl lg:text-5xl font-light">
              Wellness Is Better Together
            </h2>
            <p className="text-foreground/70 leading-relaxed">
              From yoga brunches and reading socials to sober sundowners and community supper-clubs, we're creating spaces where people can slow down, connect and build meaningful friendships.
            </p>
            <Button asChild className="bg-sage text-white hover:bg-sage/90">
              {/* Upcoming events are listed on Urbanaut, like the Community tile above */}
              <a href="https://urbanaut.app/about-copperandcloves" target="_blank" rel="noopener noreferrer">
                View Upcoming Events
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Our Studio */}
    <section className="relative h-[500px] lg:h-[600px] overflow-hidden">
      <Carousel
        opts={{ align: "start", loop: true }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: false,
          }) as any,
        ]}
        className="absolute inset-0 h-full"
      >
        <CarouselContent className="h-full ml-0">
          <CarouselItem className="pl-0 h-full basis-full">
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <Image src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-general/FIT_P57.jpg" alt="Studio movement class" fill className="object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="pl-0 h-full basis-full">
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <Image src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-general/Mat_Pilates_by_Physique_57.jpg" alt="Mat pilates session" fill className="object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="pl-0 h-full basis-full">
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <Image src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-general/DSC08847.jpg" alt="Wellness event at the studio" fill className="object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="pl-0 h-full basis-full">
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <Image src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-general/C1360T01.jpg" alt="Studio space" fill className="object-cover" />
            </div>
          </CarouselItem>
          <CarouselItem className="pl-0 h-full basis-full">
            <div className="relative h-[500px] lg:h-[600px] w-full">
              <Image src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-general/C1373T01.jpg" alt="Movement studio" fill className="object-cover" />
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>

      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="absolute inset-0 z-20 flex items-center justify-center">
        <div className="text-center text-white space-y-6 px-6 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-sage/10 border border-sage/20">
            <Heart className="h-4 w-4 text-sage" />
            <span className="text-sm font-medium text-sage uppercase tracking-wide">Wellbeing</span>
          </div>
          <h2 className="font-display text-4xl lg:text-6xl font-light">
            Our Studio
          </h2>
          <p className="text-lg lg:text-xl leading-relaxed">
            Movement classes, wellness events and a space you can hire for your own.
          </p>
          <div className="pt-2 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-copper hover:bg-copper/90 text-white">
              <a href="https://www.thestudiobycopperandcloves.in/" target="_blank" rel="noopener noreferrer">
                Explore Our Studio
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
              <Link href="/host-an-event">Host an Event</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Products - Coming Soon */}
    <section className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text & CTA */}
          <div className="space-y-8">
            <h2 className="text-balance font-display text-[28px] md:text-[36px] font-light sm:whitespace-nowrap">
              {/* non-breaking spaces keep the name "Copper + Cloves" on one line when it wraps on small phones */}
              Bring Copper{" "}+{" "}Cloves Home
            </h2>
            
            <div className="space-y-6">
              <p className="text-base text-foreground/80 leading-relaxed">
                Soon you'll be able to enjoy some of our favourite pantry staples at home. We're launching:
              </p>
              
              <ul className="text-base text-foreground/80 leading-relaxed space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Boxes of our signature granola.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Your favourites of our salad dressings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Our much-loved dips like romesco and basil-walnut pesto.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Our SuperSeed topper.</span>
                </li>
              </ul>
            </div>

            <form 
              action="https://docs.google.com/forms/d/e/1FAIpQLSc5JYdpCE0FenQJjlH59-p1Un1rlE_qCGF5PIao6arK9dQt3A/formResponse"
              method="POST"
              target="_blank"
              className="flex flex-col sm:flex-row gap-3 max-w-md pt-4"
              onSubmit={(e) => {
                const form = e.currentTarget;
                const emailInput = form.elements.namedItem('entry.981765683') as HTMLInputElement;
                
                setTimeout(() => {
                  if (emailInput) {
                    emailInput.value = '';
                  }
                  alert('Thank you! We\'ll notify you when our pantry staples launch.');
                }, 100);
              }}
            >
              <Input 
                name="entry.981765683"
                type="email" 
                placeholder="Your email"
                className="h-11 sm:flex-1"
                required 
              />
              <Button type="submit" size="lg" className="sm:w-auto h-11 gap-2 normal-case">
                Be the first to know
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Right Column: Image */}
          <div className="relative h-[325px] lg:h-[390px] rounded-lg overflow-hidden">
            <Image
              src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/landing/eco-products-granola.jpg"
              alt="Copper + Cloves chai-spiced granola with yoghurt and orange"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Journal Section */}
    <section className="section-padding bg-white">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto space-y-6 mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-copper/10 border border-copper/20">
            <BookOpen className="h-4 w-4 text-copper" />
            <span className="text-sm font-medium text-copper uppercase tracking-wide">the Journal</span>
          </div>
          <p className="text-foreground/70 leading-relaxed">
            Recipes you'll come back to. Straightforward nutrition you can trust. Reflections on food, wellbeing and everyday habits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Featured Blog Posts */}
          <Link href="/blog/lemon-coconut-cookies" className="group">
            <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow h-full">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/journal/lemon-coconut-cookies.jpg"
                  alt="Lemon Coconut Cookies"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardContent className="p-6 space-y-3">
                <Badge variant="secondary" className="bg-sage/10 text-sage border-sage/20">Recipe</Badge>
                <h3 className="font-display text-xl font-semibold group-hover:text-copper transition-colors">
                  Lemon Coconut Cookies
                </h3>
                <p className="text-sm text-foreground/70 line-clamp-2">
                  Bright, citrusy and perfectly chewy - these cookies are a sunshine-in-a-bite moment.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/blog/start-by-slowing-down" className="group">
            <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow h-full">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Sarah_C_C_Subscription_Photoshoot_May_2024-22_1_.jpg"
                  alt="Start By Slowing Down"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardContent className="p-6 space-y-3">
                <Badge variant="secondary" className="bg-copper/10 text-copper border-copper/20">Lifestyle</Badge>
                <h3 className="font-display text-xl font-semibold group-hover:text-copper transition-colors">
                  Start By Slowing Down
                </h3>
                <p className="text-sm text-foreground/70 line-clamp-2">
                  In a world that glorifies busy, slowing down is a radical act of self-care.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/blog/breakfast-smoothie-bowl" className="group">
            <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow h-full">
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/journal/breakfast-smoothie-bowl.jpg"
                  alt="Breakfast Smoothie Bowl"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <CardContent className="p-6 space-y-3">
                <Badge variant="secondary" className="bg-sage/10 text-sage border-sage/20">Nutrition</Badge>
                <h3 className="font-display text-xl font-semibold group-hover:text-copper transition-colors">
                  Breakfast Smoothie Bowl
                </h3>
                <p className="text-sm text-foreground/70 line-clamp-2">
                  A vibrant, nutrient-packed start to your day that tastes as good as it looks.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="border-copper text-copper hover:bg-copper/5">
            <Link href="/blog">
              Explore All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
    </>
  );
}
