import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/quote/success"] }],
    sitemap: "https://hearthandhaul.com/sitemap.xml",
  };
}
