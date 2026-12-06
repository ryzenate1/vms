import Link from "next/link";
import { formatINR, pricing } from "@/lib/business";

export const steps: [string, string][] = [
  ["Tell us the job", "Where the site is, what needs digging or moving, and when you need us."],
  ["Get a quotation", `We confirm the equipment and the charge. The minimum is ${pricing.minHours} hours from ${formatINR(pricing.minCharge)}.`],
  ["Agree the plan", "We confirm timing, site access and the final charge before work starts."],
];

/** The booking sequence is genuinely ordered, so numbering is meaningful here. */
export function Steps({ withCta = false }: { withCta?: boolean }) {
  return (
    <section className="section" aria-labelledby="book-h">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="book-h" className="h2">How booking works.</h2>
          <p className="lead mt-6 measure">Three steps from your first message to the machine on site.</p>
          {withCta && (
            <div className="mt-8 flex flex-wrap gap-3">
              <Link data-quote href="/contact#quote" className="btn btn-ink">Request a Quote</Link>
              <Link href="/services" className="btn btn-white">View services</Link>
            </div>
          )}
        </div>
        <ol className="space-y-6 lg:col-span-7">
          {steps.map(([t, d], i) => (
            <li key={t} className="reveal card grid grid-cols-[2.5rem_1fr] gap-4 p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-amber font-semibold" aria-hidden="true">{i + 1}</span>
              <div><h3 className="h3">{t}</h3><p className="muted mt-2 measure">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
