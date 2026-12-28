import type { GetServerSideProps } from "next";
import { SITE_URL, mainPages, sitemapOnlyPages } from "@/lib/site";
import { articles, isoDate } from "@/lib/journal";

/**
 * https://copperandcloves.com/sitemap.xml: the list of every page (and journal photo) for
 * Google and Bing. Built from src/lib/site.ts and src/lib/journal.ts, so a new journal post
 * appears here as soon as it is added to journal.ts.
 */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const loc = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

function buildSitemap(): string {
  const pages = [...mainPages, ...sitemapOnlyPages].map(
    (p) => `  <url>\n    <loc>${loc(p.path)}</loc>\n    <changefreq>${p.path === "/blog" ? "weekly" : "monthly"}</changefreq>\n    <priority>${p.path === "/" ? "1.0" : "0.8"}</priority>\n  </url>`,
  );
  const posts = articles.map(
    (a) =>
      `  <url>\n    <loc>${loc(`/blog/${a.slug}`)}</loc>\n    <lastmod>${isoDate(a.date)}</lastmod>\n    <changefreq>yearly</changefreq>\n    <priority>0.6</priority>\n` +
      `    <image:image>\n      <image:loc>${esc(a.image)}</image:loc>\n      <image:title>${esc(a.title)}</image:title>\n    </image:image>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...pages, ...posts].join("\n")}
</urlset>
`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.write(buildSitemap());
  res.end();
  return { props: {} };
};

export default function Sitemap() {
  return null;
}
