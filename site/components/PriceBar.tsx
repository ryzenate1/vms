import { formatINR, pricing } from "@/lib/business";

/** Visual of how the charge builds: the first 3 hours are one minimum charge, then ₹1,000 per extra hour. */
export function PriceBar() {
  const extra = [4, 5, 6, 7];
  return (
    <figure aria-label="How the charge builds up">
      <div className="pricebar" aria-hidden="true">
        <div className="flex min-h-24 items-end rounded-[10px] bg-amber p-4 font-semibold">
          First {pricing.minHours} hours · {formatINR(pricing.minCharge)}
        </div>
        {extra.map((h) => (
          <div key={h} className={`${h === 7 ? "hidden sm:flex" : "flex"} min-h-24 flex-col justify-end rounded-[10px] border-[1.5px] border-ink/70 p-3 text-sm`}>
            <span className="muted">Hour {h}</span>
            <span className="font-semibold">+{formatINR(pricing.extraPerHour)}</span>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">
        The first {pricing.minHours} hours are charged together at {formatINR(pricing.minCharge)}. Each hour after that adds {formatINR(pricing.extraPerHour)}.
      </figcaption>
    </figure>
  );
}
