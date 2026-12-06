import type { MetadataRoute } from "next";
import { absUrl } from "@/lib/business";

export const dynamic = "force-static";

const pages = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.8 },
  { path: "/our-work", priority: 0.8 },
  { path: "/documentary", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: absUrl(p.path), priority: p.priority }));
}
