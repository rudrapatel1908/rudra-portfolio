import type { MetadataRoute } from "next";
import { home } from "./portfolioSite";

export default function sitemap(): MetadataRoute.Sitemap {
  return home ? [{ url: home }] : [];
}
