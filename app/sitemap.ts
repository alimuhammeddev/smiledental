import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { team } from "@/lib/team";
import { treatmentCategories } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; freq: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "monthly" },
    { path: "/treatments", priority: 0.9, freq: "monthly" },
    ...treatmentCategories.map((c) => ({ path: `/treatments/${c.slug}`, priority: 0.9, freq: "monthly" as const })),
    { path: "/our-fees", priority: 0.8, freq: "monthly" },
    { path: "/contact-us", priority: 0.8, freq: "yearly" },
    { path: "/smile-gallery", priority: 0.7, freq: "monthly" },
    { path: "/about-us", priority: 0.7, freq: "yearly" },
    { path: "/our-team", priority: 0.7, freq: "yearly" },
    ...team.map((m) => ({ path: `/our-team/${m.slug}`, priority: 0.5, freq: "yearly" as const })),
    { path: "/privacy-policy", priority: 0.2, freq: "yearly" },
  ];
  return pages.map((p) => ({ url: `${SITE_URL}${p.path}`, changeFrequency: p.freq, priority: p.priority }));
}
