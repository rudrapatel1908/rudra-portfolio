import type { MetadataRoute } from "next";
import { home } from "./portfolioSite";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(home ? { sitemap: home + "sitemap.xml" } : {}),
  };
}
