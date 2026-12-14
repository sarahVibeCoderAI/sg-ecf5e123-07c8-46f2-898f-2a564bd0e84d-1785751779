import { Plus } from "@/components/Plus";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { purpose, nourishers, wordmark } from "./content";

/**
 * Our Purpose, told as a sum: the noise of modern wellness is crossed out, then the things
 * that nourish us are added up, plus by plus, to the plus in our name.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: 0.9, ease },
};

// The sum plays left to right (top to bottom on phones): plus, then photo, then the next plus...
// Every plus arrives as a cross (×) and turns into a plus: what we cross out becomes what we add.
const STEP = 0.5; // seconds between one value and the next
const crossToPlus = {
  hidden: { opacity: 0, scale: 0.2, rotate: -45 },
  shown: (i: number) => ({ opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.55, ease, delay: i * STEP - 0.15 } }),
};
const sumReveal = {
  photo: {
    hidden: { opacity: 0, y: 24 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * STEP + 0.15 } }),
  },
  // after the fifth photo: rule the line, then give the total
  line: { hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1, ease, delay: 4 * STEP + 0.8 } } },
  total: { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 4 * STEP + 1.5 } } },
};

// The payoff: the line, then COPPER and CLOVES slide together, then the plus (at its
// wordmark size) arrives as a cross and turns into a plus.
const payoff = {
  line: { hidden: { opacity: 0, y: 20 }, shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } },
  copper: { hidden: { opacity: 0, x: -48 }, shown: { opacity: 1, x: 0, transition: { duration: 1.1, ease, delay: 0.6 } } },
  cloves: { hidden: { opacity: 0, x: 48 }, shown: { opacity: 1, x: 0, transition: { duration: 1.1, ease, delay: 0.6 } } },
  plus: {
    hidden: { opacity: 0, rotate: -45 },
    shown: {
      opacity: 1,
      rotate: 0,
      transition: { opacity: { duration: 0.3, delay: 1.5 }, rotate: { type: "spring" as const, stiffness: 90, damping: 11, delay: 1.6 } },
    },
  },
};

// Which crossing-out each noise phrase is (0 to 3), so they go one after another
const noiseOrder = purpose.noise.map((_, k) => purpose.noise.slice(0, k).filter((q) => q.noise).length);
// The noise is left whole to be read first. The crossing-out starts once the reader has
// scrolled on to "We think there's a simpler way." (when that line is a fifth of the way up the screen).
const STRIKE_START = 100; // ms after that point is reached
const STRIKE_GAP = 675; // ms between crossings-out
const STRIKE_DURATION = 750; // ms each line takes to draw across its phrase

export function HomePurpose() {
  const [struck, setStruck] = useState(false);
  // "That's what we're building at", then the wordmark stands in for "Copper + Cloves."
  const closingLead = purpose.closing.replace(/\s*Copper \+ Cloves\.?$/, "");

  return (
    <section className="bg-brand-kale text-brand-oat">
      {/* 1. The belief */}
      <div className="container max-w-5xl pb-20 pt-24 text-center lg:pb-28 lg:pt-36">
        <motion.p {...rise} className="mb-8 text-[0.78rem] font-semibold uppercase tracking-[0.25em] text-brand-copper">
          {purpose.eyebrow}
        </motion.p>
        <motion.h2 {...rise} className="text-balance font-display text-[clamp(2.1rem,4.6vw,4.25rem)] font-light leading-[1.08]">
          {purpose.belief}
        </motion.h2>
        <motion.p {...rise} transition={{ ...rise.transition, delay: 0.15 }} className="mt-12 font-display text-[clamp(3.2rem,9vw,8rem)] italic leading-none text-brand-copper">
          {purpose.answer}
        </motion.p>
        <motion.p {...rise} transition={{ ...rise.transition, delay: 0.3 }} className="mx-auto mt-8 max-w-2xl text-balance font-display text-[clamp(1.25rem,2.2vw,1.85rem)] italic leading-snug text-brand-oat/80">
          {purpose.answerMore}
        </motion.p>
      </div>

      {/* 2. Subtraction: the noise gets crossed out, line by line */}
      <div className="container max-w-5xl border-t border-brand-oat/15 py-20 lg:py-28">
        <motion.p {...rise} className="mb-8 max-w-2xl font-display text-[clamp(1.35rem,2.2vw,1.8rem)] leading-snug text-brand-oat/75">
          {purpose.tension}
        </motion.p>
        <p className="font-display text-[clamp(1.9rem,4vw,3.4rem)] font-light leading-[1.22]">
          {purpose.noise.map((part, k) =>
            part.noise ? (
              <span
                key={k}
                className="bg-[linear-gradient(#C5A394,#C5A394)] bg-[position:0_60%] bg-no-repeat transition-[background-size,color] ease-out motion-reduce:transition-none"
                style={{
                  backgroundSize: struck ? "100% 0.075em" : "0% 0.075em",
                  color: struck ? "rgba(244, 238, 230, 0.45)" : undefined,
                  transitionDuration: `${STRIKE_DURATION}ms`,
                  transitionDelay: `${STRIKE_START + noiseOrder[k] * STRIKE_GAP}ms`,
                }}
              >
                {part.text}
              </span>
            ) : (
              <span key={k}>{part.text}</span>
            )
          )}
        </p>
        {/* The line rises in as it comes into view; scrolling on past it starts the crossing-out */}
        <motion.div onViewportEnter={() => setStruck(true)} viewport={{ once: true, margin: "0px 0px -20% 0px" }} className="mt-12">
          <motion.p {...rise} className="font-display text-[clamp(2.2rem,4.6vw,4rem)] italic leading-tight text-brand-copper">
            {purpose.simpler}
          </motion.p>
        </motion.div>
      </div>

      {/* 3. Addition: five capsules joined by the plus from our name. On phones the same sum is
             written down the page, as by hand: a plus beside each line, a rule, then the total. */}
      {/* starts once the photos reach the middle of the screen, so the reader sees each plus arrive */}
      <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, margin: "0px 0px -40% 0px" }} className="container max-w-6xl pb-20 lg:pb-28">
        <ul className="space-y-5 lg:grid lg:grid-cols-5 lg:gap-12 lg:space-y-0">
          {nourishers.map((n, i) => (
            <li
              key={n.text}
              className="grid grid-cols-[1.75rem_6.5rem_minmax(0,1fr)] items-center gap-x-4 sm:grid-cols-[2rem_8rem_minmax(0,1fr)] lg:block"
            >
              <span className="flex justify-center lg:hidden">
                {i > 0 && (
                  <motion.span variants={crossToPlus} custom={i} className="block">
                    <Plus className="h-6 w-6 text-brand-copper" />
                  </motion.span>
                )}
              </span>
              <div className="relative">
                <motion.div variants={sumReveal.photo} custom={i} className="relative aspect-[396/552] overflow-hidden rounded-full">
                  <Image src={n.src} alt={n.alt} fill sizes="(min-width: 1024px) 18vw, 128px" className="object-cover" style={{ objectPosition: n.position }} />
                </motion.div>
                {i > 0 && (
                  <motion.span variants={crossToPlus} custom={i} className="absolute -left-10 top-1/2 -mt-4 hidden h-8 w-8 lg:block">
                    <Plus className="h-8 w-8 text-brand-copper" />
                  </motion.span>
                )}
              </div>
              <motion.p variants={sumReveal.photo} custom={i} className="font-display text-[1.55rem] leading-tight sm:text-[1.8rem] lg:mt-6 lg:text-center lg:text-[1.35rem] lg:leading-snug">
                {n.text}
              </motion.p>
            </li>
          ))}
        </ul>
        {/* the line drawn under a sum, then its total */}
        <motion.span variants={sumReveal.line} className="mt-8 block h-px origin-left bg-brand-copper lg:mt-16" />
        <motion.p
          variants={sumReveal.total}
          className="mt-6 pl-11 font-display text-[clamp(1.5rem,2.2vw,1.85rem)] italic leading-snug text-brand-oat/85 sm:pl-12 lg:mt-10 lg:pl-0 lg:text-center"
        >
          {purpose.nourishTitle}
        </motion.p>
      </motion.div>

      {/* 4. The payoff: the plus between all those things is the plus in our name */}
      <motion.div
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -30% 0px" }}
        className="container max-w-5xl border-t border-brand-oat/15 py-24 text-center lg:py-32"
      >
        <motion.p variants={payoff.line} className="text-balance font-display text-[clamp(1.2rem,5.2vw,3.6rem)] font-light leading-[1.15]">
          {closingLead}
        </motion.p>
        <div role="img" aria-label="Copper + Cloves" className="mt-7 flex items-center justify-center lg:mt-12">
          {(["copper", "plus", "cloves"] as const).map((part) => (
            <motion.div key={part} variants={payoff[part]} style={part === "plus" ? { transformOrigin: wordmark.plusCentre } : undefined}>
              <Image
                src={wordmark[part].src}
                alt=""
                width={wordmark[part].width}
                height={wordmark.height}
                className="h-[clamp(1.5rem,4.2vw,3.5rem)] w-auto"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
