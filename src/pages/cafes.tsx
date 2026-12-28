import { SEO } from "@/components/SEO";
import { cafeNodes, faqNode } from "@/lib/schema";
import { cafesFaq } from "@/lib/cafes-faq";
import { cafes as cafeInfo } from "@/lib/site";
import { CafeHours } from "@/components/CafeHours";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Script from "next/script";
import { MapPin, Clock, Wifi, PawPrint, SunMedium, ArrowRight, Phone, BookOpen, ShoppingBag, Shirt, Instagram } from "lucide-react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious } from
"@/components/ui/carousel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Cafes() {
  const cafes = [
  {
    id: 1,
    name: "Indiranagar",
    anchor: "indiranagar",
    description: "Our flagship, set in a beautiful white bungalow.",
    address: "549A, 9th A Main Rd, Hoysala Nagar, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "+91 8904293030",
    image: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/c_c_cafe_4_.jpg",
    amenities: ["Dine-in", "Takeaway", "Pet Friendly", "Bookstore", "Boutique Shopping", "Garden Seating", "Indoor Seating"],
    deliveryRadius: "3km delivery radius",
    mapsUrl: "https://maps.app.goo.gl/HxsBbogFjbZVSEpK7",
    tags: []
  },
  {
    id: 2,
    name: "Lavelle Road",
    anchor: "lavelle-road",
    address: "4, Walton Rd, Good Earth, off Lavelle Road, Ashok Nagar, Bengaluru, Karnataka 560001",
    phone: "+91 8792194527",
    image: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/raj_11_of_23_.jpg",
    amenities: ["Garden Seating", "Indoor Seating", "Takeaway", "Pet Friendly", "Dine In", "Boutique Shopping"],
    deliveryRadius: "3km delivery radius",
    mapsUrl: "https://maps.app.goo.gl/uYJyXegy1MTPichcA",
    tags: []
  },
  {
    id: 3,
    name: "Domlur/The Studio",
    anchor: "domlur",
    address: "4th Floor, 167, 2nd Stage, 2nd Cross, Shankarnag Rd, Domlur, Bengaluru, Karnataka 560071",
    phone: "+91 9008426703",
    image: "https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/A7406794_1_.jpg",
    amenities: ["Workout Studio", "Dine-in", "Take Away", "Co-working Friendly", "Indoor Seating", "Natural Light", "Solo Friendly"],
    deliveryRadius: "3km delivery radius",
    mapsUrl: "https://maps.app.goo.gl/DQs1BRv2DzSW1uN59",
    hostHref: "/host-an-event",
    tags: []
  }];


  return (
    <>
      <SEO
        title="Our Cafés in Indiranagar, Lavelle Road & Domlur | Copper + Cloves"
        description="Visit our 100% plant-based cafés in Indiranagar, Lavelle Road and Domlur, Bangalore: brunch, great coffee, gardens, a bookstore, community events and dog-friendly spaces."
        jsonLd={[...cafeNodes(), faqNode("/cafes", cafesFaq)]} />
      
      <Navigation />
      <main>
        {/* Hero - Photo Collage with Text Overlay */}
        <section className="relative">
          {/* Photo Collage Grid */}
          <div className="relative h-[70vh] lg:h-[80vh] overflow-hidden">
            <div className="grid grid-cols-4 grid-rows-3 gap-2 h-full">
              {/* Large hero image - top left, 2x2 */}
              <div className="col-span-2 row-span-2 relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/DSC04391.jpeg"
                  alt="Copper + Cloves food"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 40%' }} />
                
              </div>
              
              {/* Top right - stacked */}
              <div className="relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/IMG_8074_1_.JPG"
                  alt="Fresh dishes"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 45%' }} />
                
              </div>
              <div className="relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/c_c_cafe_42_.jpg"
                  alt="Artisan coffee"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 40%' }} />
                
              </div>
              
              {/* Middle right */}
              <div className="col-span-2 relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/DSC04320.jpeg"
                  alt="Colorful brunch"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 45%' }} />
                
              </div>
              
              {/* Bottom row */}
              <div className="relative h-full overflow-hidden rounded-lg">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/IMG_5274.jpeg"
                  alt="Cafe interior detail"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 25vw" />
                
              </div>
              <div className="relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/DSC08534.jpg"
                  alt="Brunch spread"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 45%' }} />
                
              </div>
              <div className="col-span-2 relative">
                <Image
                  src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/A7406787.jpg"
                  alt="Menu highlights"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center 40%' }} />
                
              </div>
            </div>
          </div>
        </section>

        {/* Full-Bleed Manifesto Section */}
        <section 
          className="relative bg-[#305853] text-[#FAF8F5]"
          style={{
            width: '100vw',
            marginLeft: 'calc(-50vw + 50%)',
            marginRight: 'calc(-50vw + 50%)'
          }}>
          <div className="py-[72px] px-6 lg:py-[120px] lg:px-[5%]">
            <div className="max-w-7xl mx-auto">
              {/* Desktop: 2-column asymmetric layout | Mobile: stacked */}
              <div className="grid lg:grid-cols-[40%_60%] gap-12 lg:gap-16">
                {/* Left Column - Sticky Anchor Statement */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <h2 
                    className="font-display font-light leading-[1.1]"
                    style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)' }}>
                    We think cafés can do more.
                  </h2>
                </div>

                {/* Right Column - Manifesto Points */}
                <div className="space-y-8 lg:space-y-10">
                  {/* Manifesto Promises */}
                  <div className="space-y-6 lg:space-y-8">
                    <p 
                      className="leading-[1.7]"
                      style={{ 
                        fontSize: 'clamp(1.125rem, 2vw, 1.75rem)',
                        letterSpacing: '0.02em'
                      }}>
                      They can serve food that genuinely makes people feel better.
                    </p>
                    
                    <p 
                      className="leading-[1.7]"
                      style={{ 
                        fontSize: 'clamp(1.125rem, 2vw, 1.75rem)',
                        letterSpacing: '0.02em'
                      }}>
                      They can support local growers.
                    </p>
                    
                    <p 
                      className="leading-[1.7]"
                      style={{ 
                        fontSize: 'clamp(1.125rem, 2vw, 1.75rem)',
                        letterSpacing: '0.02em'
                      }}>
                      They can become part of everyday life.
                    </p>
                    
                    <p 
                      className="leading-[1.7]"
                      style={{ 
                        fontSize: 'clamp(1.125rem, 2vw, 1.75rem)',
                        letterSpacing: '0.02em'
                      }}>
                      They can bring neighbours together.
                    </p>
                  </div>

                  {/* Concluding Statement */}
                  <div className="pt-4 lg:pt-6 space-y-6">
                    <p 
                      className="leading-[1.7]"
                      style={{ 
                        fontSize: 'clamp(1.125rem, 2vw, 1.75rem)',
                        letterSpacing: '0.02em'
                      }}>
                      They can make healthy eating feel exciting instead of restrictive.
                    </p>
                    
                    <p 
                      className="italic font-bold"
                      style={{ 
                        fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                        letterSpacing: '0.01em',
                        color: '#C5A394'
                      }}>
                      That's the kind of café we're building.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cafes Grid */}
        <section className="py-12 lg:py-16 bg-muted/30">
          <div className="container max-w-6xl">
            <div className="text-center mb-12 space-y-6">
              {/* The page's main heading (h1): the photo collage above has no text */}
              <h1
                className="font-display font-light leading-[1.1]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)' }}>
                Find Your Neighbourhood Café
              </h1>
              <div className="text-lg lg:text-xl text-foreground/80 leading-relaxed max-w-4xl mx-auto space-y-2">
                <p>Nourishment Begins Here.</p>
                <p>Fresh food made properly. Great coffee. Spaces that bring people together.</p>
              </div>
            </div>
            {/* Phones: stacked cards. Tablets: one wide card per café, photo on the left. Desktop: three columns. */}
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
              {cafes.map((cafe) =>
              <Card key={cafe.id} id={cafe.anchor} className="scroll-mt-24 overflow-hidden border-border bg-card hover:shadow-lg transition-shadow flex flex-col h-full md:flex-row lg:flex-col">
                  <div className="relative h-64 overflow-hidden md:h-auto md:w-2/5 md:shrink-0 lg:h-64 lg:w-auto">
                    <Image
                    src={cafe.image}
                    alt={`${cafe.name} cafe`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 40vw, 33vw" />

                  </div>
                  <CardContent className="p-6 sm:p-8 space-y-4 flex flex-col flex-1">
                    <div>
                      <h2 className="font-display text-2xl font-semibold mb-2">
                        {cafe.name}
                      </h2>
                      <p className="text-foreground/70">{cafe.address}</p>
                    </div>

                    {cafe.tags.length > 0 &&
                  <div className="flex flex-wrap gap-2">
                        {cafe.tags.map((tag, idx) =>
                    <Badge key={idx} variant="secondary" className="bg-muted text-foreground/70">
                            {tag}
                          </Badge>
                    )}
                      </div>
                  }

                    <div className="space-y-3 pt-4">
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Phone</p>
                          <a href={`tel:${cafe.phone.replace(/\s/g, '')}`} className="-my-2 inline-block py-2 text-sm text-foreground/70 hover:text-primary transition-colors">
                            {cafe.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-medium text-sm">Hours</p>
                          <CafeHours id={cafe.anchor} className="text-sm text-foreground/70" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {cafe.amenities.map((amenity, idx) =>
                      <Badge key={idx} variant="secondary" className="bg-muted text-foreground/70">
                            {amenity}
                          </Badge>
                      )}
                      </div>
                    </div>

                    {/* Domlur also links to hiring the Studio: the two buttons sit side by side when
                        the card is wide enough (tablets), one above the other when it isn't */}
                    <div className="pt-6 mt-auto border-t border-border flex flex-wrap gap-3">
                      <Button asChild className="flex-1 basis-40 bg-secondary hover:bg-secondary/90 text-white">
                        <a href={cafe.mapsUrl} target="_blank" rel="noopener noreferrer">
                          Get Directions
                        </a>
                      </Button>
                      {cafe.hostHref &&
                      <Button asChild variant="outline" className="flex-1 basis-40 border-secondary text-secondary hover:bg-secondary/5 hover:text-secondary">
                          <Link href={cafe.hostHref}>Host an Event Here</Link>
                        </Button>
                      }
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Community Pillar Section - Full Bleed */}
        <section className="relative w-full h-[50vh] lg:h-[60vh] overflow-hidden">
          <Image
            src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/raj_17_compressed.jpg"
            alt="Community at Copper + Cloves"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <h2 className="font-display text-4xl lg:text-6xl font-light text-white text-center max-w-4xl">
              We believe community is the missing pillar of wellness
            </h2>
          </div>
        </section>

        {/* Editorial Community & Rituals Section */}
        <section 
          className="py-[60px] px-6 lg:py-[100px] lg:px-[6%] pb-8 lg:pb-12"
          style={{ backgroundColor: '#F4EEE6' }}>
          <div className="max-w-7xl mx-auto">
            {/* 2-Column Asymmetric Grid */}
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Column (7 columns) - Editorial Header & Event Chips */}
              <div className="lg:col-span-7 space-y-8">
                {/* Section Kicker */}
                <p 
                  className="uppercase tracking-[0.15em] text-sm font-semibold"
                  style={{ color: '#C5A394' }}>
                  COMMUNITY & RITUALS
                </p>

                {/* Main Headline */}
                <h2 
                  className="font-display font-light leading-[1.1]"
                  style={{ 
                    fontSize: 'clamp(2.4rem, 4vw, 3.6rem)',
                    color: '#305853'
                  }}>
                  Something's Always Happening
                </h2>

                {/* Body Copy */}
                <p 
                  className="text-lg leading-relaxed"
                  style={{ color: 'rgba(48, 88, 83, 0.9)' }}>
                  Every week, our cafés become home to reading socials, book launches, supper clubs, thrift markets, puppy meet-ups, run clubs and workshops.
                </p>

                {/* Event Badges System */}
                <div className="flex flex-wrap gap-3 pt-4">
                  {[
                    { label: 'Reading Socials', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Book Launches', url: 'https://champaca.in/blogs/events' },
                    { label: 'Supper Clubs', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Thrift Markets', url: 'https://www.instagram.com/lovemetwice_vintageandthrift/?hl=en' },
                    { label: 'Puppy Meet-ups', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Yoga Brunches', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Friday Work Deli', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Salsa Evenings', url: 'https://urbanaut.app/about-copperandcloves' },
                    { label: 'Cooking Workshops', url: 'https://urbanaut.app/about-copperandcloves' }
                  ].map((event) => (
                    <a
                      key={event.label}
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ease-in-out"
                      style={{
                        backgroundColor: '#FFFFFF',
                        color: '#305853',
                        border: '1px solid #B8A38F'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#305853';
                        e.currentTarget.style.color = '#F4EEE6';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.color = '#305853';
                      }}>
                      {event.label}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column (5 columns) - The Analog Club Feature Card */}
              <div className="lg:col-span-5 lg:mt-12">
                <a 
                  href="https://urbanaut.app/about-copperandcloves"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block">
                  <div 
                    className="rounded-xl p-8 lg:p-10 space-y-6 transition-transform duration-300 hover:scale-[1.02]"
                    style={{ backgroundColor: '#305853' }}>
                    {/* Status Indicators Row */}
                    <div className="flex items-center justify-between gap-4">
                      <p 
                        className="uppercase text-xs font-semibold tracking-[0.05em]"
                        style={{ color: '#C5A394' }}>
                        MONTHLY DETOX RITUAL
                      </p>
                      <div 
                        className="px-3 py-1 rounded-full text-xs font-medium"
                        style={{
                          color: '#8E947A',
                          border: '1px solid #8E947A'
                        }}>
                        NO PHONES ALLOWED
                      </div>
                    </div>

                    {/* Card Title */}
                    <h3 
                      className="font-display font-light"
                      style={{ 
                        fontSize: 'clamp(1.8rem, 2.5vw, 2.4rem)',
                        color: '#F4EEE6'
                      }}>
                      The Analog Club
                    </h3>

                    {/* Card Description */}
                    <p 
                      className="leading-relaxed"
                      style={{ color: 'rgba(244, 238, 230, 0.9)' }}>
                      We also host Analog Club—our monthly digital detox where phones are put away and conversations take centre stage.
                    </p>

                    {/* CTA Link */}
                    <span 
                      className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 mt-4"
                      style={{ color: '#C5A394' }}>
                      Explore upcoming gatherings →
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Community Cards Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="container max-w-7xl">
            {/* Three Community Cards: stacked on phones, one wide row each on tablets, three columns on desktop */}
            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto pb-12">
              {/* Indiranagar */}
              <Card className="overflow-hidden border-border bg-white md:grid md:grid-cols-2 md:items-center lg:block">
                <Carousel className="w-full">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Indiranagar-events/c_c_cafe_7_.jpg"
                          alt="Indiranagar community event"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Indiranagar-events/IMG_3706.jpeg"
                          alt="Indiranagar gathering"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Indiranagar-events/IMG_4524.jpeg"
                          alt="Indiranagar cafe space"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/Indiranagar-events/IMG_25612023Raj_Kashyap.JPG"
                          alt="Indiranagar reading social"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                <CardContent className="p-6 sm:p-8 space-y-3">
                  <h3 className="font-display text-2xl font-semibold">Indiranagar</h3>
                  <p className="font-semibold text-foreground/90">Books, brunch & community.</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Browse Champaca Bookstore, discover thoughtfully curated local brands, join reading socials, thrift markets and puppy adoption days.
                  </p>
                </CardContent>
              </Card>

              {/* Lavelle Road */}
              <Card className="overflow-hidden border-border bg-white md:grid md:grid-cols-2 md:items-center lg:block">
                <Carousel className="w-full">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/lavelle-road/raj_3_of_23_.jpg"
                          alt="Lavelle Road outdoor seating"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/lavelle-road/raj_17_of_23_.jpg"
                          alt="Lavelle Road cafe interior"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/lavelle-road/raj_23_of_23_.jpg"
                          alt="Lavelle Road garden"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/lavelle-road/dog_at_lavelle.jpeg"
                          alt="Dog friendly at Lavelle Road"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                <CardContent className="p-6 sm:p-8 space-y-3">
                  <h3 className="font-display text-2xl font-semibold">Lavelle Road</h3>
                  <p className="font-semibold text-foreground/90">Brunch, shopping & slow weekends.</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Settle in after a Cubbon run, browse Good Earth and Nicobar, or join one of our seasonal workshops and community gatherings.
                  </p>
                </CardContent>
              </Card>

              {/* Domlur/The Studio */}
              <Card className="overflow-hidden border-border bg-white md:grid md:grid-cols-2 md:items-center lg:block">
                <Carousel className="w-full">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG02912.jpg"
                          alt="Domlur Studio"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG09564.jpg"
                          alt="Domlur workshops"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/BAG09544_1_.jpg"
                          alt="Domlur movement session"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/C1373T01.jpg"
                          alt="Domlur creative space"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <Image
                          src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/studio-events/C1425T01_2_.jpg"
                          alt="Domlur community gathering"
                          fill
                          className="object-cover" />
                        
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                <CardContent className="p-6 sm:p-8 space-y-3">
                  <h3 className="font-display text-2xl font-semibold">Domlur/ The Studio</h3>
                  <p className="font-semibold text-foreground/90">Move, create & connect.</p>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    Home to yoga and Pilates brunches, sound healing, creative workshops and Analog Club—our monthly digital detox gathering.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Community Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 max-w-2xl mx-auto">
              <Button asChild size="lg" className="bg-copper hover:bg-copper/90 text-white">
                <a href="https://chat.whatsapp.com/FMu0HIKYBhyHqOI1qzkbQz?s=cl&p=i&ilr=0&amv=0" target="_blank" rel="noopener noreferrer">
                  Join Our WhatsApp Community
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-copper text-copper hover:bg-copper/5">
                <a href="https://urbanaut.app/about-copperandcloves" target="_blank" rel="noopener noreferrer">
                  Check Out Upcoming Events
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Instagram Feed Section */}
        <section className="py-20 bg-[#FAF8F5] border-t border-[#E8E2DA]">
          <div className="max-w-7xl mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-12 space-y-4">
              <p className="uppercase tracking-[1.5px] text-xs text-foreground/60 font-semibold">
                COMMUNITY & MOVEMENT
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-semibold">
                Connect with us{" "}
                <a
                  href="https://www.instagram.com/copperandcloves/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-[#A36A53] transition-colors">
                  
                  @copperandcloves
                </a>
              </h2>
              <a
                href="https://www.instagram.com/copperandcloves/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2.5 text-foreground/70 hover:text-[#A36A53] transition-colors text-sm">

                join our 17k strong community
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Instagram Grid - Live Feed via Behold */}
            <div className="w-full">
              {/* @ts-expect-error - behold-widget is a custom web component from Behold.so */}
              <behold-widget feed-id="oO9ZBaWmPzk1V5xbqPS0"></behold-widget>
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-12">
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white"
                asChild>
                
                <a
                  href="https://www.instagram.com/copperandcloves/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2">
                  
                  <Instagram className="w-5 h-5" />
                  Follow us on Instagram
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* FAQ Section */}
      <section className="section-padding bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12 space-y-4">
            <p className="text-sm tracking-wider text-foreground/60 uppercase">
              Plan your visit
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light">
              Everything you need to know before dropping by.
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Have questions about opening hours, laptop policies, parking, or pets? We've got you covered.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-0">
            {/* Question 1 */}
            <AccordionItem value="item-1" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                What are your opening hours?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4 space-y-6">
                <p>Our cafés each have slightly different opening hours, so we've listed them below.</p>
                
                <div className="space-y-4">
                  {cafeInfo.map((c) => (
                    <div key={c.id}>
                      <h4 className="font-semibold text-foreground mb-2">{c.shortName}</h4>
                      <CafeHours id={c.id} />
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Question 2 */}
            <AccordionItem value="item-2" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Is there parking?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Indiranagar</h4>
                  <p>We offer valet parking from Tuesday to Sunday. On Mondays, there's street parking along 9th A Main, where we're located, and it's usually easy to find a spot. We're also just a two-minute walk from Indiranagar Metro Station, so the Metro is an easy option too.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Lavelle Road</h4>
                  <p>Parking around Lavelle Road is limited. We usually recommend parking at UB City, which is just a three-minute walk away. We're also hoping to introduce valet parking in the future.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Domlur / The Studio</h4>
                  <p>Domlur is a quieter neighbourhood, and you'll usually find street parking in the surrounding lanes.</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Question 3 */}
            <AccordionItem value="item-3" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Can I work from the café?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Domlur / The Studio</h4>
                  <p>Absolutely. Domlur is our most work-friendly café, with plenty of natural light, free Wi-Fi and lots of plug points. We also offer half-day and full-day co-working passes. If you're looking to balance work with wellbeing, you can even join a class at The Studio before or after your workday.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Indiranagar</h4>
                  <p>During the week, we have a dedicated co-working room where laptops are welcome. Our garden and main café are laptop-free spaces on weekdays, creating a calmer atmosphere for everyone. At weekends, we don't accommodate co-working anywhere in the café—we'd much rather you came to slow down, enjoy brunch and spend time with friends.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Lavelle Road</h4>
                  <p>Laptops are welcome at our indoor tables on weekdays, with free Wi-Fi and plug points available along the high bar. Our garden is always a laptop-free space, and we don't offer co-working on weekends.</p>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Question 4 */}
            <AccordionItem value="item-4" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Where can I order Copper + Cloves for delivery?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4">
                <p>If you're in Bangalore, you can order your favourite Copper + Cloves dishes through Swiggy or Zomato. Everything is prepared fresh in small batches in our kitchen before it's delivered to your door.</p>
              </AccordionContent>
            </AccordionItem>

            {/* Question 5 */}
            <AccordionItem value="item-5" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Do you take reservations?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4">
                <p>We're a walk-in café, so we don't take bookings.</p>
                <p className="mt-4">If there's a wait, we'll add your name to our waitlist. In the meantime, grab a coffee, browse the bookstore or our partner stores, or simply relax—we'll let you know as soon as your table is ready.</p>
              </AccordionContent>
            </AccordionItem>

            {/* Question 6 */}
            <AccordionItem value="item-6" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Are your cafés pet friendly?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4">
                <p>Yes! Dogs are welcome at our Indiranagar and Lavelle Road cafés, and we even have a menu created especially for them. Unfortunately, the Studio/Domlur is not pet-friendly.</p>
              </AccordionContent>
            </AccordionItem>

            {/* Question 7 */}
            <AccordionItem value="item-7" className="border-b border-border/30 py-6">
              <AccordionTrigger className="text-left font-display text-xl md:text-2xl font-normal hover:text-primary transition-colors normal-case">
                Do you have vegan and gluten-free options?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-foreground/70 leading-relaxed pt-4">
                <p>Everything on our menu is 100% plant-based, with plenty of gluten-free options available including gluten-free bread (it's seeded and very delicious) as a chargeable substitute. If you have other allergies or dietary requirements, just let our team know and we'll be happy to help.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Support CTA Block */}
          <div className="mt-16 p-8 bg-muted/30 border border-border/30 rounded-lg text-center space-y-4">
            <h3 className="font-display text-2xl md:text-3xl font-light text-foreground">
              Planning a large group visit, event, or private gathering?
            </h3>
            <p className="text-base text-foreground/70">
              Reach out to our cafe managers directly or book a space.
            </p>
            <Button asChild size="lg" className="mt-4">
              <Link href="/contact">Contact our cafe teams</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />

      {/* Behold Widget Script */}
      <Script id="behold-widget-script" strategy="afterInteractive">
        {`
          (() => {
            if(window.__bhldScript)return;window.__bhldScript=true;
            const d=document,s=d.createElement("script");s.type="module";
            s.src="https://w.behold.so/widget.js";setTimeout(()=>{d.head.append(s);},0);
          })();
        `}
      </Script>
    </>);

}