import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion, useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { hero, heroCycle } from "./content";

/**
 * The home page hero, "The Plus": the "+" in our name is our philosophy, wellness by
 * addition. A photo in the capsule of the C + C badge, with the badge's plus beside it.
 */

const ease = [0.22, 1, 0.36, 1] as const;

/** The hero's plus: its two strokes draw in as a cross, then it turns an eighth into a plus. */
function HeroPlus({ className = "" }: { className?: string }) {
  const stroke = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.7, ease: "easeInOut" as const, delay },
  });
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      aria-hidden
      className={className}
      initial={{ rotate: -45 }}
      animate={{ rotate: 0 }}
      transition={{ duration: 0.9, ease, delay: 2.1 }}
    >
      <motion.path d="M12 2v20" {...stroke(0.9)} />
      <motion.path d="M2 12h20" {...stroke(1.4)} />
    </motion.svg>
  );
}

// The plus adds moments: once it has become a plus, every few seconds it pulses and the capsule
// moves on to the next thing that nourishes us. The hero is the sum further down, in miniature.
const CYCLE_START = 3500; // ms after load: the first pulse comes just after the plus settles (at 3 s)
const CYCLE_EVERY = 3000; // ms between moments
const FADE = 1.1; // s for the next photo to fade in over the last

export function HomeHero() {
  const [lead, rest] = hero.headline.split(", ");
  const [moment, setMoment] = useState(0);
  const [hovered, setHovered] = useState(false);
  const capsule = useRef<HTMLDivElement>(null);
  const onScreen = useInView(capsule);
  const reduceMotion = useReducedMotion();
  const plus = useAnimationControls();
  const started = useRef(false);

  // Runs only while the hero is on screen and the mouse isn't resting on the photo; never for
  // people who have asked their device for less motion.
  useEffect(() => {
    if (reduceMotion || !onScreen || hovered) return;
    let every: ReturnType<typeof setInterval> | undefined;
    const next = () => {
      setMoment((m) => (m + 1) % heroCycle.length);
      plus.start({ scale: [1, 1.3, 1], transition: { duration: 0.8, times: [0, 0.35, 1], ease: "easeInOut" } });
    };
    const first = setTimeout(
      () => {
        started.current = true;
        next();
        every = setInterval(next, CYCLE_EVERY);
      },
      started.current ? CYCLE_EVERY : CYCLE_START
    );
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [reduceMotion, onScreen, hovered, plus]);

  return (
    <section className="relative overflow-hidden bg-brand-oat">
      <div className="container relative grid items-center gap-10 py-10 lg:min-h-[calc(100svh-81px)] lg:max-h-[920px] lg:grid-cols-12 lg:gap-12 lg:py-14">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease }}
            className="font-display text-[clamp(3.2rem,7.4vw,7.25rem)] font-light leading-[0.98] tracking-[-0.02em] text-brand-kale"
          >
            {lead},
            <br />
            <em className="italic">{rest}</em>
          </motion.h1>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.4 }} className="mt-10 max-w-xl space-y-6">
            <p>
              <span className="mb-2 block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-brand-kale/70">{hero.questionLead}</span>
              <span className="block font-display text-[clamp(1.5rem,2.3vw,2.05rem)] italic leading-snug text-brand-kale">{hero.question}</span>
            </p>
            <p className="leading-relaxed text-foreground/70">{hero.body}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-brand-kale text-brand-oat hover:bg-brand-kale/90">
                <Link href={hero.primary.href}>{hero.primary.label}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-brand-kale bg-transparent text-brand-kale hover:bg-brand-kale/5 hover:text-brand-kale">
                <Link href={hero.secondary.href}>{hero.secondary.label}</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* The photo sits in the badge's capsule, with the badge's plus beside it */}
        <motion.div
          ref={capsule}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease }}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className="relative order-1 mx-auto w-[62%] max-w-[400px] lg:order-2 lg:col-span-5 lg:w-[82%]"
        >
          <div className="absolute -inset-3 rounded-full border border-brand-copper lg:-inset-4" />
          <div className="relative aspect-[396/552] overflow-hidden rounded-full bg-brand-kale">
            {/* The new moment fades in on top; the last one stays put beneath it until it has, then goes */}
            {heroCycle.map((m, i) => {
              const shown = i === moment;
              return (
                <motion.div
                  key={m.src}
                  aria-hidden={!shown}
                  initial={false}
                  animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
                  transition={
                    shown
                      ? { opacity: { duration: FADE, ease: "easeInOut" }, scale: { duration: FADE + 0.8, ease } }
                      : { delay: FADE, duration: 0 }
                  }
                  className="absolute inset-0"
                  style={{ zIndex: shown ? 1 : 0 }}
                >
                  <Image
                    src={m.src}
                    alt={shown ? m.alt : ""}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 34vw, 62vw"
                    className="object-cover"
                    style={{ objectPosition: m.position }}
                  />
                </motion.div>
              );
            })}
          </div>
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 lg:-left-24">
            <motion.div animate={plus}>
              <HeroPlus className="h-14 w-14 text-brand-copper lg:h-24 lg:w-24" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
