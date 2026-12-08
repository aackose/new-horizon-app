import type { MetadataRoute } from "next";
import { PLANS } from "@/data/plans";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly") => ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "daily"),
    page("/availability", 0.9, "daily"),
    page("/floor-plans", 0.9, "weekly"),
    ...PLANS.map((plan) => page(`/floor-plans/${plan.slug}`, 0.8, "daily")),
    page("/map", 0.7, "daily"),
    page("/find-my-match", 0.7, "weekly"),
    page("/amenities", 0.6, "monthly"),
    page("/neighborhood", 0.6, "monthly"),
    page("/gallery", 0.5, "monthly"),
    page("/faq", 0.6, "monthly"),
    page("/visit", 0.7, "monthly"),
    page("/help", 0.6, "monthly"),
    page("/pets", 0.6, "monthly"),
    page("/brochure", 0.5, "monthly"),
    page("/refer", 0.3, "monthly"),
    page("/accessibility", 0.3, "monthly"),
    page("/privacy", 0.3, "monthly"),
    page("/cookies", 0.3, "monthly"),
    page("/disclaimer", 0.3, "monthly"),
    page("/fair-housing", 0.3, "monthly"),
  ];
}
