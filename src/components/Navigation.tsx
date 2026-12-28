"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cafes", label: "Our Cafés" },
  { href: "/subscription", label: "Meal Subscription" },
  { href: "/host-an-event", label: "Host an Event" },
  { href: "/blog", label: "Journal" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const { pathname } = useRouter();
  // The Journal's recipe pages (/blog/...) count as being on the Journal
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const handleScroll = () => {
      // Check if we're within the first 800px (hero + manifesto sections)
      setIsAtTop(window.scrollY < 800);
    };

    // Initial check
    handleScroll();

    // Listen to scroll events
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Dynamic text color classes based on scroll position
  const textColorClass = isAtTop 
    ? "text-[#305853]" 
    : "text-foreground/70";
  
  const hoverColorClass = isAtTop
    ? "hover:text-[#305853]/70"
    : "hover:text-primary";

  const menuIconClass = isAtTop
    ? "text-[#305853]"
    : "text-foreground";

  // py-3 makes each link a comfortable tap on an iPad in landscape without
  // changing how it looks; touch screens also get the text 1px larger
  const desktopLinkClass = `py-3 text-[11px] touch:text-xs font-medium ${textColorClass} ${hoverColorClass} transition-colors uppercase tracking-wider whitespace-nowrap`;

  return (
    <nav 
      className="sticky top-0 z-50 w-full border-b transition-all duration-300"
      style={{
        borderColor: isAtTop ? 'rgba(48, 88, 83, 0.1)' : 'rgba(0, 0, 0, 0.08)',
        backgroundColor: isAtTop ? 'rgba(244, 238, 230, 0.65)' : 'rgba(250, 247, 242, 0.65)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        boxShadow: isAtTop 
          ? '0 2px 16px rgba(0, 0, 0, 0.04)' 
          : '0 2px 16px rgba(0, 0, 0, 0.04)'
      }}>
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-8 lg:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <Image 
              src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/logo-horizontal.png" 
              alt="Copper + Cloves" 
              width={250}
              height={50}
              className="h-10 w-auto object-contain transition-opacity duration-300"
              style={{ 
                filter: isAtTop ? 'none' : 'none' 
              }}
              priority
            />
          </Link>

          {/* Desktop Navigation. The gaps are sized for six links: wider gaps squeeze the logo. */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-4 xl:gap-7">
            <Link href="/cafes" className={desktopLinkClass}>
              Our Cafes
            </Link>
            <Link href="/subscription" className={desktopLinkClass}>
              Meal Subscription
            </Link>
            <Link href="/host-an-event" className={desktopLinkClass}>
              Host an Event
            </Link>
            <Link href="/blog" className={desktopLinkClass}>
              Journal
            </Link>
            <Link href="/careers" className={desktopLinkClass}>
              Careers
            </Link>
            <Link href="/contact" className={desktopLinkClass}>
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Hamburger Menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="lg:hidden">
                {/* 44px tap target, nudged right so the icon lines up with the page edge */}
                <Button variant="ghost" size="icon" className={`-mr-2 h-11 w-11 [&_svg]:size-6 ${menuIconClass}`}>
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm bg-background px-6 sm:max-w-sm">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="mt-12 flex flex-col">
                  {navLinks.map((link) => {
                    const current = isCurrent(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={current ? "page" : undefined}
                        className={`border-b border-border/60 py-4 text-base font-medium uppercase tracking-wider transition-colors hover:text-primary ${
                          current ? "text-brand-kale" : "text-foreground/70"
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                  <div className="mt-8">
                    <Button asChild size="lg" className="w-full text-xs uppercase tracking-wider">
                      <Link href="/subscription" onClick={() => setOpen(false)}>
                        Subscribe Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Subscribe Button - Desktop */}
            <div className="hidden lg:block flex-shrink-0">
              <Button 
                asChild 
                size="default" 
                className="text-[11px] touch:text-xs uppercase tracking-wider px-6 transition-all duration-300">
                <Link href="/subscription">Subscribe Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}