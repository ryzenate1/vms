import { absUrl, business } from "@/lib/business";

/** Only verified facts. LocalBusiness requires a real address, so it appears only once one is configured. */
export function organizationLd() {
  const sameAs: string[] = [];
  const base = {
    "@context": "https://schema.org",
    "@id": `${business.siteUrl}/#organization`,
    name: business.name,
    url: business.siteUrl,
    founder: { "@type": "Person", name: business.founder.name, jobTitle: "Founder and Owner" },
    ...(business.phone ? { telephone: business.phone.e164 } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  if (business.address && business.phone) {
    return {
      ...base,
      "@type": "LocalBusiness",
      image: `${business.siteUrl}/media/og-vms-jcb-earthmoving.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.address.street,
        addressLocality: business.address.locality,
        addressRegion: business.address.region,
        postalCode: business.address.postalCode,
        addressCountry: business.address.country,
      },
      ...(business.serviceAreas.length
        ? { areaServed: business.serviceAreas.map((a) => ({ "@type": "Place", name: a })) }
        : {}),
    };
  }
  return { ...base, "@type": "Organization" };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
