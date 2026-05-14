import type { MetadataRoute } from "next";

const BASE_URL = "https://aflowsolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/work",
    "/about",
    "/contact",
    "/blog",
    "/careers",
    "/signin",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  const now = new Date();
  return routes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
