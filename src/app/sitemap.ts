import type { MetadataRoute } from "next";

const siteUrl = "https://gefest.nordblank.cz";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/nerukhomist", "/proektuvannya", "/pro-nas", "/kontakty"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
