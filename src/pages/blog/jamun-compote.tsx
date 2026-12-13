import { SEO } from "@/components/SEO";
import { journalPostMeta, type JournalPostSEO } from "@/lib/schema-journal";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Clock, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function JamunCompote({ seo }: { seo: JournalPostSEO }) {
  return (
    <>
      <SEO
        title="Jamun Compote - The Notebook | Copper + Cloves"
        {...seo}
        description="Summers bring mangoes and when they go, they leave us with jamuns. This jamun compote helps to extend the season."
        image="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/journal/jamun-compote.jpg"
      />
      <Navigation />
      <main className="min-h-screen bg-background">
        <article className="container mx-auto max-w-4xl px-4 py-12">
          <Link
            href="/blog"
            className="-mt-2.5 mb-6 inline-flex items-center py-2.5 text-sm text-muted-foreground hover:text-foreground"
          >
            ← Back to The Notebook
          </Link>

          <header className="mb-8">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Jamun Compote
            </h1>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10 Min</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>1-2 Serves</span>
              </div>
            </div>
          </header>

          <div className="mb-12">
            <Image
              src="https://copper-cloves-website.s3.ap-south-1.amazonaws.com/website/journal/jamun-compote.jpg"
              alt="Jamun Compote"
              width={1500}
              height={1500}
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="w-full h-auto rounded-lg"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground/90 leading-relaxed mb-8">
              Summers bring mangoes and when they go, they leave us with jamuns. This jamun compote helps to extend the season and is fresh, made without refined sugar and as with the rest of our recipes, delicious and nutritious.
            </p>

            <section className="mb-12 bg-card p-8 rounded-lg border border-border">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                Ingredients
              </h2>
              <ul className="space-y-2 text-foreground/80">
                <li>850g jamun</li>
                <li>Juice of one lemon</li>
                <li>4 tbsp jaggery liquid or honey</li>
                <li>1 tsp sea salt</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-6">
                What To Do
              </h2>
              <ol className="space-y-4 text-foreground/80">
                <li className="pl-2">
                  <strong className="text-foreground">1.</strong> Deseed the jamun and chop finely
                </li>
                <li className="pl-2">
                  <strong className="text-foreground">2.</strong> Put it in a blender along with the lemon, salt and jaggery liquid and blend to a very fine paste, it should be a bright purple smooth paste
                </li>
                <li className="pl-2">
                  <strong className="text-foreground">3.</strong> Pour it out into a pan and bring to the boil on a high heat, then turn down to a medium heat and reduce until its reaches a jam-like consistency.
                </li>
                <li className="pl-2">
                  <strong className="text-foreground">4.</strong> Let it chill and store in your fridge in an airtight container.
                </li>
                <li className="pl-2">
                  <strong className="text-foreground">5.</strong> Serving ideas: Top a bowl of dahi or coconut yogurt and sprinkle pomegranate and pumpkin seeds. Use it to top your overnight oats jar or spread with your natural almond or peanut butter on toast. You could drizzle over fresh grated coconut, sliced banana and some sprinkled nuts on your morning chapati for a delicious breakfast!
                </li>
              </ol>
            </section>

            <section className="mb-8 bg-muted/30 p-6 rounded-lg">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                Nutrition Profile
              </h3>
              <p className="text-foreground/80">
                amun is a pretty underrated fruit, the list of nutritional benefits is impressive. Jamun can be highly beneficial for diabetics because its low glycemic index turns starch into energy keeping blood sugar levels in check. The fruit's skin has antibacterial properties which can help to ease digestive problems, and the skin contains beneficial antioxidants.
              </p>
            </section>

            <footer className="mt-12 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Recipe by Sarah Nicole Edwards
              </p>
            </footer>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

// Search and AI data for this post (title, date, recipe details), prepared when the site is built
export const getStaticProps = () => ({ props: { seo: journalPostMeta("jamun-compote") } });
