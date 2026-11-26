import type { MetadataRoute } from "next";

// Test version: ask search engines not to list it. Remove this when you launch publicly.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
