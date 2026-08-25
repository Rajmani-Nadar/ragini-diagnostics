import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { packages } from "@/data/packages";
import { blogArticles } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://raginidiagnostics.example.com";
  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/packages`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/gallery`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/careers`, changeFrequency: "monthly", priority: 0.4 },
    ...services.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: service.popular ? 0.8 : 0.6,
    })),
    ...packages.map((item) => ({
      url: `${baseUrl}/packages/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: item.featured ? 0.8 : 0.7,
    })),
    ...blogArticles.map((article) => ({
      url: `${baseUrl}/blog/${article.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
