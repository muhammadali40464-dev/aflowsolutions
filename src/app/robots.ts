import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://aflowsolutions.com/sitemap.xml",
    host: "https://aflowsolutions.com",
  };
}
