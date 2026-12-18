import type { MetadataRoute } from "next";
import { articles } from "../lib/articles";
import { SITE_URL, projects, services } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "layanan/",
    "portofolio/",
    "paket/",
    "blog/",
    "tentang/",
    "kontak/",
    "privasi/",
    "syarat/",
  ];
  const today = new Date();

  return [
    ...staticPaths.map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...services.map((service) => ({
      url: `${SITE_URL}/layanan/${service.slug}/`,
      lastModified: today,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/portofolio/${project.slug}/`,
      lastModified: today,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}/`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
