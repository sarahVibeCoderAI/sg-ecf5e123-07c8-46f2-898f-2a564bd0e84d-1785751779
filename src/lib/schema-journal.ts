/**
 * Structured data for The Journal: the listing page, recipes (schema.org Recipe) and articles.
 * Only used when the site is built (in getStaticProps), so the recipe data is not sent to
 * visitors' browsers as JavaScript: it reaches the page as ready-made structured data.
 */
import { SITE_URL, brand } from "./site";
import { articles, isoDate, type Article } from "./journal";
import { recipes } from "./recipes";
import { FOUNDER_ID, ORG_ID, breadcrumbNode, url, type Node } from "./schema";

const BLOG_ID = `${SITE_URL}/blog#journal`;

const articleUrl = (a: Article) => url(`/blog/${a.slug}`);

/** The Journal listing page */
export function journalNode(): Node {
  return {
    "@type": "Blog",
    "@id": BLOG_ID,
    url: url("/blog"),
    name: `The Journal by ${brand.name}`,
    description: "Plant-based recipes, straightforward nutrition and reflections on food, wellbeing and everyday habits.",
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
    blogPost: articles.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      url: articleUrl(a),
      image: a.image,
      datePublished: isoDate(a.date),
      author: { "@id": FOUNDER_ID },
    })),
  };
}

/**
 * Everything a journal post page passes to <SEO>. Each post page prepares it at build time:
 *   export const getStaticProps = () => ({ props: { seo: journalPostMeta("pea-smash") } });
 * and spreads it after its own title: <SEO title="..." {...seo} description="..." />.
 * Recipes get a consistent "… – Plant-Based Recipe | Copper + Cloves" title; articles keep their own.
 */
export function journalPostMeta(slug: string) {
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    ...(recipes[slug] ? { title: `${a.title} – Plant-Based Recipe | ${brand.name}` } : {}),
    image: a.image,
    type: "article" as const,
    publishedTime: isoDate(a.date),
    jsonLd: journalPostNodes(slug),
  };
}

export type JournalPostSEO = ReturnType<typeof journalPostMeta>;

/** A journal post: a Recipe when the post is one, otherwise an article. Plus its breadcrumb trail. */
export function journalPostNodes(slug: string): Node[] {
  const a = articles.find((x) => x.slug === slug);
  if (!a) return [];
  const page = articleUrl(a);
  const shared = {
    "@id": `${page}#${recipes[slug] ? "recipe" : "article"}`,
    url: page,
    mainEntityOfPage: page,
    description: a.excerpt,
    image: [a.image],
    datePublished: isoDate(a.date),
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": BLOG_ID },
    inLanguage: "en-IN",
  };
  const r = recipes[slug];
  const post: Node = r
    ? {
        "@type": "Recipe",
        name: a.title,
        ...shared,
        keywords: ["vegan", "plant-based", "healthy", a.title.toLowerCase()].join(", "),
        suitableForDiet: "https://schema.org/VeganDiet",
        recipeCategory: r.recipeCategory,
        ...(r.recipeCuisine ? { recipeCuisine: r.recipeCuisine } : {}),
        ...(r.totalTime ? { totalTime: r.totalTime } : {}),
        ...(r.recipeYield ? { recipeYield: r.recipeYield } : {}),
        recipeIngredient: r.ingredients,
        recipeInstructions: r.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
      }
    : {
        "@type": "BlogPosting",
        headline: a.title,
        ...shared,
        articleSection: a.category,
        keywords: a.categories.join(", "),
      };
  return [
    post,
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "The Journal", path: "/blog" },
      { name: a.title, path: `/blog/${a.slug}` },
    ]),
  ];
}
