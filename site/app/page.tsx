import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Gallery, type Tile } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";
import { Lineage } from "@/components/Lineage";
import { CtaBand } from "@/components/CtaBand";
import { Steps } from "@/components/Steps";
import { ServiceBand } from "@/components/ServiceBand";
import { VideoBand } from "@/components/VideoBand";
import { CameraIcon, ChatIcon, HomeIcon, PhoneIcon, TagIcon } from "@/components/Icons";
import { business, formatINR, pricing, publicServices, telHref, whatsappHref } from "@/lib/business";
import { pageMeta } from "@/lib/seo";
import type { ClipKey } from "@/lib/media";

export const metadata = pageMeta({
  title: "JCB Hire and Earthmoving | VMS Traders and Earth Movers",
  description: `Family-run JCB backhoe hire, excavation, trenching and material handling for construction sites. Minimum booking ${pricing.minHours} hours from ${formatINR(pricing.minCharge)}.`,
  path: "",
});

const bandClips: ClipKey[] = ["dig", "rings", "loader"];

const tiles: Tile[] = [
  { id: "backhoeRaise", className: "col-span-12 md:col-span-8", ratio: "16 / 10", sizes: "(min-width:768px) 66vw, 100vw" },
  { id: "cab", className: "col-span-6 md:col-span-4", ratio: "4 / 5", sizes: "(min-width:768px) 33vw, 50vw" },
  { id: "ringLower", className: "col-span-6 md:col-span-5", ratio: "4 / 3", sizes: "(min-width:768px) 42vw, 50vw" },
  { id: "loaderBricks", className: "col-span-12 md:col-span-7", ratio: "16 / 10", sizes: "(min-width:768px) 58vw, 100vw" },
  { id: "crewBlocks", className: "col-span-12 md:col-span-7", ratio: "16 / 10", sizes: "(min-width:768px) 58vw, 100vw" },
  { id: "nightBucket", className: "col-span-12 md:col-span-5", ratio: "4 / 3", sizes: "(min-width:768px) 42vw, 100vw" },
];

export default function Home() {
  const wa = whatsappHref("Hello VMS, I'd like a JCB quotation.");
  const tel = telHref();
  return (
    <>
      <Hero image="loaderTilt" title="JCB and earthmoving, family run.">
        <p className="lead enter enter-2 !text-ink/80">
          Backhoe excavation, trenching and material handling for construction sites. Minimum booking {pricing.minHours} hours, from {formatINR(pricing.minCharge)}.
        </p>
        <div className="enter enter-3 mt-7 flex flex-wrap gap-3">
          <Link data-quote href="/contact#quote" className="btn btn-ink">Request a Quote</Link>
          <Link href="/our-work" className="btn btn-white">Explore Our Work</Link>
          {wa && <a href={wa} rel="noopener" className="btn btn-wa"><ChatIcon /> WhatsApp</a>}
          {tel && <a href={tel} className="btn btn-amber"><PhoneIcon /> Call</a>}
        </div>
      </Hero>

      {/* Three plain facts, hairline columns */}
      <section className="section !pt-6 !pb-14 md:!pt-10 md:!pb-20" aria-label="Why VMS">
        <div className="wrap">
          <div className="rule-grow h-px bg-ink" aria-hidden="true" />
          <ul className="grid md:grid-cols-3 md:gap-10">
            {[
              [TagIcon, "Pricing stated upfront", `Minimum ${pricing.minHours} hours at ${formatINR(pricing.minCharge)}, then ${formatINR(pricing.extraPerHour)} per hour. GST available.`],
              [CameraIcon, "Real machines, real sites", "Every photo and clip here was supplied by VMS from working sites."],
              [HomeIcon, "Family run", `Founded by ${business.founder.name}, with ${business.nextGeneration.name} now involved in the business.`],
            ].map(([Icon, t, d]) => {
              const I = Icon as () => React.JSX.Element;
              return (
                <li key={t as string} className="reveal flex gap-4 border-b border-rule py-7 md:border-0">
                  <span className="mt-0.5 shrink-0"><I /></span>
                  <div><h2 className="font-semibold tracking-tight">{t as string}</h2><p className="muted mt-1 text-[0.95rem] leading-snug">{d as string}</p></div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Services as moving photographs */}
      <section className="section band-stack !pb-0" aria-labelledby="cap-h">
        <div className="wrap pb-10 md:pb-14">
          <h2 id="cap-h" className="reveal h2 max-w-[18ch]">The right equipment. For the work ahead.</h2>
        </div>
        <div className="space-y-px">
          {publicServices.map((sv, i) => (
            <ServiceBand key={sv.slug} clip={bandClips[i]} title={sv.name} text={sv.summary} blend={i === 0 ? "top" : i === publicServices.length - 1 ? "bottom" : undefined} />
          ))}
        </div>
      </section>

      <Steps withCta />

      {/* Real work */}
      <section className="on-ink bg-ink text-paper section" aria-labelledby="work-h">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="work-h" className="reveal h2 md:col-span-7">Real sites. Real work.</h2>
            <p className="reveal text-paper/70 md:col-span-5">Photographs supplied by VMS from working sites. Tap any image to see it larger.</p>
          </div>
          <Gallery tiles={tiles} className="mt-12 grid grid-cols-12 gap-3 md:gap-4" />
          <p className="mt-10"><Link href="/our-work" className="btn btn-line">See all our work</Link></p>
        </div>
      </section>

      {/* Documentary teaser */}
      <VideoBand id="crew" blend="both" className="flex min-h-[70svh] items-end">
        <div className="wrap w-full pb-12 md:pb-20">
          <h2 className="reveal h1 max-w-[14ch]">See the work as it happens.</h2>
          <p className="reveal mt-4 max-w-[32rem] text-lg text-paper/85">Short clips from our site footage: digging, hauling and handling concrete rings.</p>
          <p className="reveal mt-6"><Link href="/documentary" className="btn btn-amber">Watch the documentary</Link></p>
        </div>
      </VideoBand>

      {/* Family story */}
      <section className="section" aria-labelledby="story-h">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="story-h" className="reveal h2">A name carried forward.</h2>
            <p className="reveal lead mt-6 measure">
              V, M and S are initials from the family: S. Dhanush’s great-grandfather, grandfather and father. The name carries all three.
            </p>
            <p className="reveal mt-6 measure">
              {business.founder.name} is the {business.founder.role.toLowerCase()}. His son, {business.nextGeneration.name}, is involved in the business and is helping continue it.
            </p>
            <p className="mt-8"><Link href="/about" className="link font-semibold">About the family</Link></p>
          </div>
          <div className="reveal lg:col-span-6"><Lineage /></div>
        </div>
      </section>

      <Pricing />

      {/* Service area */}
      <section className="section" aria-labelledby="area-h">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 id="area-h" className="reveal h2 lg:col-span-5">Where we work.</h2>
          <div className="lg:col-span-7">
            {business.serviceAreas.length ? (
              <>
                <p className="lead measure">We take the machine to sites in {business.serviceAreas.join(", ")}.</p>
                <p className="muted mt-4 measure">Outside these areas? Ask, and we’ll tell you honestly whether we can reach you.</p>
              </>
            ) : (
              <p className="lead measure">Tell us your site location and we’ll confirm whether we can reach it.</p>
            )}
            <p className="mt-6"><Link data-quote href="/contact#quote" className="link font-semibold">Check your location</Link></p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
