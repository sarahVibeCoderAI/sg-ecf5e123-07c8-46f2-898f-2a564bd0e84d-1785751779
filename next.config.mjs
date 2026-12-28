/** @type {import('next').NextConfig} */
import { createRequire } from "module";

// Check if element-tagger is available
function isElementTaggerAvailable() {
  try {
    const require = createRequire(import.meta.url);
    require.resolve("@softgenai/element-tagger");
    return true;
  } catch {
    return false;
  }
}

// Build turbo rules only if tagger is available
function getTurboRules() {
  if (!isElementTaggerAvailable()) {
    console.log(
      "[Softgen] Element tagger not found, skipping loader configuration"
    );
    return {};
  }

  return {
    "*.tsx": ["@softgenai/element-tagger"],
    "*.jsx": ["@softgenai/element-tagger"],
  };
}

const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    rules: getTurboRules(),
  },
  images: {
    remotePatterns: [
      {
        // All site images live in this bucket (see README)
        protocol: "https",
        hostname: "copper-cloves-website.s3.ap-south-1.amazonaws.com",
        pathname: "/website/**",
      },
    ],
  },
  allowedDevOrigins: ["*.daytona.work", "*.softgen.dev"],
  // The security header from vercel.json, set here so it applies on any host (AWS Amplify too)
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }] }];
  },
  // Old addresses that other sites still link to (e.g. magicpin's café listings)
  async redirects() {
    // The old event pages (/upcoming-events and everything under it) now go to our events on Urbanaut.
    // Temporary (307), so it is easy to point them somewhere else later.
    const events = "https://urbanaut.app/about-copperandcloves";
    return [
      { source: "/our-cafe", destination: "/cafes", permanent: true },
      { source: "/upcoming-events", destination: events, permanent: false },
      { source: "/upcoming-events/:path*", destination: events, permanent: false },
    ];
  },
};

export default nextConfig;
