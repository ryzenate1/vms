import type { MetadataRoute } from "next";
import { business } from "@/lib/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!business.indexable) {
    // Staging / unconfigured builds: keep out of search engines.
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${business.siteUrl}/sitemap.xml` };
}
