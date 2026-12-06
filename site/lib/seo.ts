import type { Metadata } from "next";
import { absUrl, business } from "./business";
import { ogImage } from "./media";

/** Per-page metadata: unique title/description, canonical, Open Graph, Twitter card. */
export function pageMeta(opts: { title: string; description: string; path: string }): Metadata {
  const url = absUrl(opts.path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: "JCB backhoe digging beside a block wall" }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [ogImage] },
  };
}
