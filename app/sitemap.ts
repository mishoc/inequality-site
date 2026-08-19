import type { MetadataRoute } from "next";
import { getAllThemes, getAllWorks } from "@/lib/research-works";
import { EXPLAINER_SLUGS } from "@/lib/explainers";
import { PERSPECTIVE_SLUGS } from "@/lib/perspectives";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://inequality-site.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ["", "/learn", "/data", "/data/us-top-income-shares", "/data/country-comparison", "/library", "/perspectives", "/resources", "/about", "/about/editorial-standards", "/about/how-we-verify-citations", "/about/corrections", "/about/contact", "/search"];
  return [
    ...fixed.map((p) => ({ url: `${BASE}${p}` })),
    ...EXPLAINER_SLUGS.map((s) => ({ url: `${BASE}/learn/${s}` })),
    ...PERSPECTIVE_SLUGS.map((s) => ({ url: `${BASE}/perspectives/${s}` })),
    ...getAllThemes().map((t) => ({ url: `${BASE}/library/themes/${t.id}` })),
    ...getAllWorks().map((w) => ({ url: `${BASE}/library/${w.type === "paper" ? "papers" : "books"}/${w.id}` })),
  ];
}
