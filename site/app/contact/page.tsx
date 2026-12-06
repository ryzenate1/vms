import { ContactButtons, ContactPending } from "@/components/Actions";
import { QuoteForm } from "@/components/QuoteForm";
import { Pricing } from "@/components/Pricing";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { business, telHref, whatsappHref } from "@/lib/business";
import { Hero } from "@/components/Hero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact and Request a JCB Quote",
  description: "Call or WhatsApp VMS Traders and Earth Movers to book a JCB backhoe or request a quotation for excavation and earthmoving.",
  path: "/contact",
});

const ready = [
  "The site location",
  "What needs to be dug, moved or cleared",
  "The date you need us",
  "Anything on site we should know about, such as access, walls or existing pipes",
];

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <Hero small image="backhoeTip" title="Request a quote.">
        <p className="lead enter enter-2 !text-ink/80">Tell us what needs to be done and where. We’ll help you discuss the right equipment and a quotation.</p>
        <div className="enter enter-3 mt-7"><ContactButtons /><ContactPending /></div>
      </Hero>

      <section id="quote" className="section !pt-6" aria-labelledby="quote-h">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="quote-h" className="h2 !text-[clamp(1.8rem,3.4vw,2.8rem)]">Have this ready.</h2>
            <ul className="mt-6 space-y-3">
              {ready.map((r) => (
                <li key={r} className="flex gap-3"><span aria-hidden="true" className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-amber" />{r}</li>
              ))}
            </ul>
            <div className="mt-10 border-t border-rule pt-6">
              <h3 className="h3">Where we work</h3>
              <p className="muted mt-2">
                {business.serviceAreas.length ? business.serviceAreas.join(", ") : "Tell us your site location and we'll confirm whether we can reach it."}
              </p>
              {business.address && (
                <p className="mt-3">{business.address.street}, {business.address.locality}, {business.address.region} {business.address.postalCode}</p>
              )}
            </div>
            {business.phone && telHref() && (
              <p className="mt-6"><a className="link text-lg font-semibold" href={telHref()!}>{business.phone.display}</a></p>
            )}
            {whatsappHref() && <p className="mt-2"><a className="link" href={whatsappHref()!} rel="noopener">Message on WhatsApp</a></p>}
          </div>
          <div className="lg:col-span-7">
            <QuoteForm idPrefix="qc" />
          </div>
        </div>
      </section>
      <Pricing cta={false} />
    </>
  );
}
