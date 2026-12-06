import Link from "next/link";
import { business, nav, publicServices, telHref, whatsappHref } from "@/lib/business";

export function Footer() {
  const tel = telHref();
  const wa = whatsappHref();
  const places = business.serviceAreas.length ? business.serviceAreas.join(", ") : null;
  return (
    <footer className="on-ink bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="inline-block rounded-[12px] bg-paper px-4 py-3 text-ink">
            <span className="block text-3xl font-extrabold leading-none tracking-[-0.06em]">VMS</span>
            <span className="block text-[0.8rem] text-grey">{business.tagline}</span>
          </p>
          <p className="mt-6 max-w-sm text-paper/70">
            Family-run JCB backhoe hire, excavation and material handling for construction sites.
          </p>
          <ul className="mt-5 space-y-1.5 text-paper/80">
            {tel && <li><a className="link" href={tel}>{business.phone!.display}</a></li>}
            {places && <li>Serving {places}</li>}
            {business.address && <li>{business.address.street}, {business.address.locality}, {business.address.region} {business.address.postalCode}</li>}
          </ul>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <p className="mb-3 font-semibold">Services</p>
          <ul className="space-y-1">
            {publicServices.map((s) => (
              <li key={s.slug}><Link href="/services" className="inline-block py-1.5 text-paper/75 no-underline hover:text-paper">{s.name}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <p className="mb-3 font-semibold">Company</p>
          <ul className="space-y-1">
            {nav.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block py-1.5 text-paper/75 no-underline hover:text-paper">{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="mb-3 font-semibold">Get in touch</p>
          <ul className="space-y-1">
            {wa && <li><a className="inline-block py-1.5 text-paper/75 hover:text-paper" href={wa} rel="noopener">WhatsApp</a></li>}
            <li><Link className="inline-block py-1.5 text-paper/75 no-underline hover:text-paper" href="/contact#quote">Request a quote</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-rule-dark">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-5 text-sm text-paper/60">
          <p>© {new Date().getFullYear()} {business.name}</p>
          <p>Prices are for guidance. Final quotation is confirmed on request.</p>
        </div>
      </div>
    </footer>
  );
}
