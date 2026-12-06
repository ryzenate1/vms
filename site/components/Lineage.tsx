import { business } from "@/lib/business";

const gens = [
  { l: "V", t: "Great-grandfather" },
  { l: "M", t: "Grandfather" },
  { l: "S", t: "Father" },
];

/** V–M–S naming lineage. Typographic; no dates, no timeline, no claim about the company's age. */
export function Lineage() {
  return (
    <div>
      <ol className="grid grid-cols-3 border-y border-ink" aria-label="The initials V, M and S and who they stand for">
        {gens.map((g, i) => (
          <li key={g.l} className={`py-6 md:py-9 ${i ? "border-l border-rule pl-5 md:pl-8" : ""}`}>
            <span aria-hidden="true" className="block text-[clamp(4.5rem,15vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.07em]">{g.l}</span>
            <span className="mt-4 block text-sm text-grey md:text-base">{g.t}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 flex items-center gap-3 text-lg">
        <span aria-hidden="true" className="h-3 w-10 rounded-full bg-amber" />
        Carried forward by {business.nextGeneration.name}.
      </p>
    </div>
  );
}
