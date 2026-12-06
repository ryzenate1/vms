import Link from "next/link";
import { Picture } from "@/components/Picture";
import { Pricing } from "@/components/Pricing";
import { Steps } from "@/components/Steps";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { business, formatINR, pricing, publicServices } from "@/lib/business";
import { Hero } from "@/components/Hero";
import { pageMeta } from "@/lib/seo";
import type { PhotoKey } from "@/lib/media";

export const metadata = pageMeta({
  title: "JCB Hire, Excavation and Material Handling Services",
  description: `JCB backhoe hire, excavation and trenching, and earth and material handling for construction sites. Minimum booking ${pricing.minHours} hours.`,
  path: "/services",
});

const images: Record<string, { id: PhotoKey; ratio: string }> = {
  "jcb-backhoe-hire": { id: "hero", ratio: "4 / 3" },
  "excavation-and-trenching": { id: "ring", ratio: "4 / 3" },
  "earth-and-material-handling": { id: "aggregate", ratio: "4 / 3" },
};

const details: Record<string, string> = {
  "jcb-backhoe-hire":
    "The JCB backhoe loader has a digging arm at the back and a loader bucket at the front. That lets one machine dig, lift and clear on the same job.",
  "excavation-and-trenching":
    "Digging out for foundations, drains and pipes, and working around concrete rings, block walls and reinforcement already in place.",
  "earth-and-material-handling":
    "Moving soil, spoil and aggregate around the site with the front bucket, loading it, heaping it and keeping working areas clear.",
};

const faqs: [string, string][] = [
  ["How is the work priced?", `The minimum booking is ${pricing.minHours} hours at a minimum charge of ${formatINR(pricing.minCharge)}. After ${pricing.minHours} hours, each additional hour is ${formatINR(pricing.extraPerHour)}.`],
  ["Is GST available?", "Yes, GST is available. Ask us how it applies to your quotation."],
  ["Does the price include travel or fuel?", "Those details are confirmed in your quotation. Ask when you contact us."],
  ["Where do you work?", business.serviceAreas.length ? `We work in ${business.serviceAreas.join(", ")}. Ask us about nearby sites.` : "Tell us your site location and we'll confirm whether we can reach it."],
];

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <Hero small image="backhoeRaise" title="What we do on site.">
        <p className="lead enter enter-2 !text-ink/80">JCB backhoe work for construction sites: digging, trenching and moving material. Hire is by the hour, with a {pricing.minHours}-hour minimum.</p>
      </Hero>

      <section className="section !pt-6" aria-label="Services">
        <div className="wrap space-y-20 md:space-y-28">
          {publicServices.map((s, i) => {
            const img = images[s.slug];
            return (
              <article key={s.slug} className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
                <div className={`frame lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Picture id={img.id} ratio={img.ratio} priority={i === 0} sizes="(min-width:1024px) 58vw, 100vw" />
                </div>
                <div className="lg:col-span-5">
                  <h2 className="h2 !text-[clamp(1.8rem,3.4vw,2.8rem)]">{s.name}</h2>
                  <p className="lead mt-5">{s.summary}</p>
                  <p className="mt-4">{details[s.slug]}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <Steps />

      <Pricing />

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="faq-h" className="h2 lg:col-span-5">Common questions.</h2>
          <div className="lg:col-span-7">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-t border-rule py-5 last:border-b">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}<span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="muted mt-2 measure">{a}</p>
              </details>
            ))}
            <p className="mt-8"><Link href="/contact#quote" className="link font-semibold">Ask us something else</Link></p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
