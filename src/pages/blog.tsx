import { SEO } from "@/components/SEO";
import { journalNode } from "@/lib/schema-journal";
import type { Node } from "@/lib/schema";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { useState } from "react";
// The list of posts lives in src/lib/journal.ts, shared with the sitemap and structured data
import { articles } from "@/lib/journal";

export default function Blog({ jsonLd }: { jsonLd: Node[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Recipes", "Mindful Eating", "Nutrition", "Lifestyle"];

  const featuredArticle = articles.find((article) => article.featured);
  const gridArticles = articles.filter((article) => !article.featured);

  const filteredArticles = articles.filter((article) => {
    if (activeCategory === "All") return true;
    return article.categories.includes(activeCategory);
  });

  return (
    <>
      <SEO
        title="The Journal | Plant-Based Recipes & Wellness | Copper + Cloves"
        description="Easy vegan recipes, straightforward nutrition and mindful-eating advice from founder Sarah Nicole Edwards and the Copper + Cloves kitchen in Bangalore."
        jsonLd={jsonLd}
      />
      <Navigation />
      <main>
        {/* Hero */}
        <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-copper/10 border border-copper/20">
                <BookOpen className="h-4 w-4 text-copper" />
                <span className="text-sm font-medium text-copper uppercase tracking-wide">The Journal</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light">
                The Journal
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Recipes you'll actually make.<br />
                Nutrition without the noise.<br />
                Thoughtful articles on food, habits and wellbeing.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-12 lg:py-16">
          <div className="container">
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-muted text-foreground/70 hover:bg-muted/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-20 lg:pb-28">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <Link
                  key={article.id}
                  href={article.slug ? `/blog/${article.slug}` : "#"}
                  className="block"
                >
                  <Card className="border-mushroom/30 bg-white shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer rounded-lg">
                    <div className="aspect-video overflow-hidden relative">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <Badge className="text-xs bg-kale/10 text-kale border-kale/20 uppercase tracking-wide">
                        {article.category}
                      </Badge>
                      <h3 className="font-display text-xl font-light line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-foreground/70 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                      <div className="pt-4 border-t border-border space-y-2">
                        <p className="text-sm font-medium">{article.author}</p>
                        <div className="flex items-center space-x-4 text-xs text-foreground/60">
                          <span>{article.date}</span>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-white">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="font-display text-3xl font-light tracking-tight sm:text-4xl">
                More Recipes Coming Soon
              </h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Follow along on Instagram <a href="https://www.instagram.com/copperandcloves/" target="_blank" rel="noopener noreferrer" className="text-sage hover:underline">@copperandcloves</a> for behind-the-scenes kitchen moments and recipe previews.
              </p>
              <Button asChild size="lg" className="bg-sage text-white hover:bg-sage/90">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Search and AI data for the journal listing, prepared when the site is built
export const getStaticProps = () => ({ props: { jsonLd: [journalNode()] } });
