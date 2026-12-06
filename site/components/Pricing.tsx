import Link from "next/link";
import { formatINR, pricing } from "@/lib/business";
import { PriceBar } from "./PriceBar";

export function Pricing({ cta = true }: { cta?: boolean }) {
  const rows: [string, string, string][] = [
    ["Minimum booking", `${pricing.minHours} hours`, ""],
    ["Minimum charge", formatINR(pricing.minCharge), "covers the minimum booking"],
    ["After 3 hours", `${formatINR(pricing.extraPerHour)} per hour`, "added to the minimum charge"],
    ["GST", "Available", "ask how it applies to your quote"],
  ];
  return (
    <section className="section" aria-labelledby="pricing-h">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="pricing-h" className="h2">Straightforward pricing.</h2>
          <p className="lead mt-6 measure">
            One minimum charge covers the first {pricing.minHours} hours. Every hour after that is {formatINR(pricing.extraPerHour)}.
            It is not {formatINR(pricing.extraPerHour)} from the first hour.
          </p>
          {cta && (
            <p className="mt-8">
              <Link data-quote href="/contact#quote" className="btn btn-ink">Get a final quote</Link>
            </p>
          )}
        </div>
        <div className="lg:col-span-7">
          <dl>
            {rows.map(([k, v, note]) => (
              <div key={k} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-rule py-5 last:border-b">
                <dt className="muted">{k}</dt>
                <dd className="text-right text-3xl font-semibold tracking-tight md:text-4xl">{v}</dd>
                {note && <dd className="col-span-2 mt-1 text-right text-sm text-grey">{note}</dd>}
              </div>
            ))}
          </dl>
          <div className="mt-10"><PriceBar /></div>
          <p className="muted mt-6 text-sm measure">
            This is a guide, not a complete quotation. Your final quote is confirmed after we know the job and the site.
          </p>
        </div>
      </div>
    </section>
  );
}
