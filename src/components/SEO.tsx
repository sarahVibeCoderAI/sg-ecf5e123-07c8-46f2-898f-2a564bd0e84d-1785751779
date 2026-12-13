import Head from "next/head";
import { useRouter } from "next/router";
import { SITE_URL, brand } from "@/lib/site";
import { baseNodes } from "@/lib/schema";

interface SEOProps {
  /** Shown in the browser tab and as the headline in Google */
  title: string;
  /** The snippet under the headline in Google (aim for 140–160 characters) */
  description: string;
  /** Picture used when the page is shared (WhatsApp, Instagram, LinkedIn…) */
  image?: string;
  /** "article" for journal posts */
  type?: "website" | "article";
  /** Publication date of a journal post, ISO format */
  publishedTime?: string;
  /** This page's own structured data (see src/lib/schema.ts) */
  jsonLd?: Record<string, unknown>[];
}

/**
 * Everything search engines, AI assistants and social apps read about a page.
 * Every page uses this once. The canonical address is worked out from the page's path, so
 * www.copperandcloves.com and other copies all point Google at https://copperandcloves.com/...
 */
export function SEO({ title, description, image = brand.shareImage, type = "website", publishedTime, jsonLd = [] }: SEOProps) {
  const { pathname } = useRouter();
  const canonical = pathname === "/" ? `${SITE_URL}/` : `${SITE_URL}${pathname}`;
  // "<" is escaped so text inside the data can never close the script tag
  const structuredData = JSON.stringify({ "@context": "https://schema.org", "@graph": [...baseNodes(), ...jsonLd] }).replace(/</g, "\\u003c");

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

      {/* Open Graph: how the page looks when shared on WhatsApp, LinkedIn, Facebook… */}
      <meta property="og:site_name" content={brand.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}

      {/* X / Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <script key="structured-data" type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
    </Head>
  );
}
