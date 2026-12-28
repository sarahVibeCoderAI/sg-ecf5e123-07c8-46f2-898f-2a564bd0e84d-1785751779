import type { ReactNode } from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Plus } from "@/components/Plus";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { brand } from "@/lib/site";
import {
  foodRates,
  hostEventNodes,
  hostFaq,
  hostPhotos,
  hostWhatsAppUrl,
  inr,
  spaceRates,
  studioAddress,
  studioMapsUrl,
  studioPhone,
} from "@/lib/host-an-event";

/** The same WhatsApp mark as in the footer */
function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <Button asChild size="lg" className={`bg-copper px-8 text-white hover:bg-copper/90 ${className}`}>
      <a href={hostWhatsAppUrl} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Contact us on WhatsApp
      </a>
    </Button>
  );
}

const sectionTitle = "font-display text-3xl font-light lg:text-5xl";

/** One line of a list, marked with the plus from the logo */
function PlusItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Plus className="mt-1.5 h-3.5 w-3.5 shrink-0 text-brand-copper" strokeWidth={2} />
      <span>{children}</span>
    </li>
  );
}

export default function HostAnEvent() {
  return (
    <>
      <SEO
        title="Event Space for Hire in Domlur, near Indiranagar | The Studio by Copper + Cloves"
        description="Hire a light-filled studio in Domlur, next to Indiranagar, by the hour. For birthdays, workshops, team days and shoots, with plant-based food. From ₹3,000 an hour plus GST."
        image={hostPhotos.space.src}
        jsonLd={hostEventNodes()}
      />
      <Navigation />
      <main>
        {/* Heading, intro and the WhatsApp button, beside a photo of an event in the Studio */}
        <section className="py-12 lg:py-20">
          <div className="container max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-6">
                <h1 className="font-display font-light leading-[1.1]" style={{ fontSize: "clamp(2.5rem, 5vw, 4.2rem)" }}>
                  Host your event with us
                </h1>
                <p className="text-lg leading-relaxed text-foreground/80 lg:text-xl">
                  A light-filled, plant-filled studio in Domlur, with our own plant-based kitchen next door. For birthdays, bachelorettes, workshops, team days and shoots.
                </p>
                <div className="pt-2">
                  <WhatsAppButton className="w-full sm:w-auto" />
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[3/2] lg:aspect-square">
                <Image
                  src={hostPhotos.hero.src}
                  alt={hostPhotos.hero.alt}
                  fill
                  priority
                  className="object-cover"
                  style={{ objectPosition: "center 35%" }}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Copper + Cloves or the Studio? */}
        <section className="bg-brand-kale text-brand-oat">
          <div className="container max-w-4xl py-14 text-center lg:py-20">
            <h2 className={sectionTitle}>Copper + Cloves or the Studio?</h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-brand-oat/90 lg:text-xl">
              Copper + Cloves is our plant-based cafés, meal subscription and catering. The Studio is our movement and events space in Domlur. When you host with us, you book the Studio and Copper + Cloves makes the food.
            </p>
          </div>
        </section>

        {/* The space */}
        <section className="py-16 lg:py-24">
          <div className="container max-w-7xl">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-8">
                <h2 className={sectionTitle}>The space</h2>
                {/* How many people fit */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {[
                    { number: "50 to 60", text: "guests standing" },
                    { number: "Up to 25", text: "seated on rented chairs" },
                    { number: "Up to 12", text: "for a sit-down meal" },
                  ].map((c) => (
                    <div key={c.text} className="rounded-xl border border-border/60 bg-white p-3 text-center sm:p-5">
                      <p className="font-display text-xl text-brand-kale sm:text-3xl">{c.number}</p>
                      <p className="mt-1 text-xs leading-snug text-foreground/70 sm:text-sm">{c.text}</p>
                    </div>
                  ))}
                </div>
                <ul className="space-y-3 text-base leading-relaxed text-foreground/80 lg:text-lg">
                  <PlusItem>
                    <strong className="font-semibold text-foreground">Included:</strong> Bluetooth speaker, floor cushions, yoga mats, one long folding table and four chairs
                  </PlusItem>
                  <PlusItem>
                    <strong className="font-semibold text-foreground">For hire:</strong> extra chairs, screen and projector
                  </PlusItem>
                  <PlusItem>Air conditioning, washroom, shower and changing room</PlusItem>
                  <PlusItem>4th floor with a lift. Parking is on the street</PlusItem>
                  <PlusItem>The studio is a barefoot space</PlusItem>
                  <PlusItem>Loud music ends by 10 pm and events finish by 11 pm</PlusItem>
                </ul>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:mt-16">
                <Image
                  src={hostPhotos.space.src}
                  alt={hostPhotos.space.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What it costs */}
        <section className="bg-white py-16 lg:py-24">
          <div className="container max-w-6xl">
            <h2 className={`${sectionTitle} mb-10 text-center lg:mb-12`}>What it costs</h2>
            {/* Two cards for the space, two for the food: 2 x 2 on phones and tablets, one row on laptops */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {spaceRates.map((r) => (
                <Card key={r.days} className="border-2 border-sage bg-card">
                  <CardContent className="space-y-2 p-4 text-center sm:p-6">
                    <h3 className="font-display text-lg font-semibold sm:text-xl">{r.days}</h3>
                    <p className="text-2xl font-bold text-sage sm:text-3xl">{inr(r.price)}</p>
                    <p className="text-sm text-foreground/70">an hour</p>
                  </CardContent>
                </Card>
              ))}
              {foodRates.map((f) => (
                <Card key={f.name} className="border-2 border-brand-copper bg-card">
                  <CardContent className="space-y-2 p-4 text-center sm:p-6">
                    <h3 className="font-display text-lg font-semibold sm:text-xl">{f.name}</h3>
                    <p className="text-2xl font-bold text-brand-kale sm:text-3xl">
                      <span className="mr-1.5 text-base font-medium text-foreground/70">{f.label}</span>
                      {inr(f.price)}
                    </p>
                    <p className="text-sm text-foreground/70">a head</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mt-5 text-center text-sm italic text-foreground/60">GST is added to all prices</p>

            <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-border/60 bg-background p-6 sm:p-8">
              <p className="text-base leading-relaxed text-foreground/80 lg:text-lg">
                <strong className="font-semibold text-foreground">Example:</strong> a birthday for 20 at the weekend, 3 hours with a snack menu, is ₹27,000 plus GST (space ₹15,000, food ₹12,000).
              </p>
            </div>
          </div>
        </section>

        {/* Booking */}
        <section className="py-16 lg:py-24">
          <div className="container max-w-3xl">
            <h2 className={`${sectionTitle} mb-8`}>Booking</h2>
            <div className="space-y-5 text-base leading-relaxed text-foreground/80 lg:text-lg">
              <p>A 50% deposit on the space and food secures your date.</p>
              <ul className="space-y-3">
                <PlusItem>If you cancel 14 days or more before, you get the full deposit back.</PlusItem>
                <PlusItem>At 7 to 13 days, you get half back.</PlusItem>
                <PlusItem>At less than 7 days, it isn&apos;t refundable.</PlusItem>
              </ul>
              <p>We need your final guest count for food 72 hours before.</p>
            </div>
          </div>
        </section>

        {/* Three more events in the Studio */}
        <section aria-label="Events at the Studio" className="pb-16 lg:pb-24">
          <div className="container max-w-7xl">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {hostPhotos.gallery.map((p) => (
                <div key={p.src} className="relative aspect-[3/4] overflow-hidden rounded-lg sm:rounded-xl">
                  <Image src={p.src} alt={p.alt} fill className="object-cover" sizes="33vw" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Questions (the same wording is in the page's structured data, from src/lib/host-an-event.ts) */}
        <section className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 className={`${sectionTitle} mb-8 text-center`}>Questions</h2>
            <Accordion type="single" collapsible>
              {hostFaq.map((qa, i) => (
                <AccordionItem key={qa.question} value={`q${i}`} className="border-b border-border/30 py-4">
                  <AccordionTrigger className="text-left font-display text-xl font-normal normal-case transition-colors hover:text-primary md:text-2xl">
                    {qa.question}
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-base leading-relaxed text-foreground/70 md:text-lg">
                    <p>{qa.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Shall we check your date? */}
        <section className="py-16 lg:py-24">
          <div className="container max-w-6xl">
            <div className="grid gap-10 rounded-2xl bg-brand-kale p-6 text-brand-oat sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
              <div className="space-y-6">
                <h2 className={sectionTitle}>Shall we check your date?</h2>
                <p className="text-lg leading-relaxed text-brand-oat/90">
                  Send us your date and timings, how many guests, and the occasion. You&apos;re welcome to come and see the space first.
                </p>
                <WhatsAppButton className="w-full sm:w-auto" />
              </div>
              <ul className="space-y-5 text-brand-oat/90 lg:pt-2">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-copper" />
                  <a href={`tel:${studioPhone.tel}`} className="-my-2 py-2 hover:text-white hover:underline">
                    {studioPhone.display}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-copper" />
                  <a href={`mailto:${brand.studioEmail}`} className="-my-2 break-words py-2 hover:text-white hover:underline">
                    {brand.studioEmail}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-copper" />
                  <div>
                    <p className="leading-relaxed">{studioAddress}</p>
                    <a
                      href={studioMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2 py-2 text-sm font-medium text-brand-oat underline underline-offset-4 hover:text-white"
                    >
                      Get Directions
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
