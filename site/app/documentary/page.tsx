import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Gallery, type Tile } from "@/components/Gallery";
import { VideoBand } from "@/components/VideoBand";
import { VideoPlayer } from "@/components/VideoPlayer";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { clips, type ClipKey } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Documentary: JCB Backhoe and Loader Work on Site",
  description: "Short films and stills of VMS JCB machines digging, hauling soil and handling concrete rings on working construction sites.",
  path: "/documentary",
});

type Chapter = { id: string; title: string; text: string; clip: ClipKey; tiles: Tile[] };
const t = (id: Tile["id"], className: string, ratio: string, sizes: string): Tile => ({ id, className, ratio, sizes });

const chapters: Chapter[] = [
  {
    id: "digging", title: "Digging", clip: "dig",
    text: "A backhoe working a heap of sand beside a concrete block channel: the arm swings out, the bucket fills and tips.",
    tiles: [
      t("sandPile", "col-span-12 md:col-span-7", "16 / 10", "(min-width:768px) 58vw, 100vw"),
      t("backhoeTip", "col-span-12 md:col-span-5", "4 / 3", "(min-width:768px) 42vw, 100vw"),
    ],
  },
  {
    id: "hauling", title: "Moving soil", clip: "loader",
    text: "The front loader carries a full bucket of red soil across the site and tilts it out where it is needed.",
    tiles: [
      t("loaderTilt", "col-span-12 md:col-span-5", "4 / 3", "(min-width:768px) 42vw, 100vw"),
      t("loaderBricks", "col-span-12 md:col-span-7", "16 / 10", "(min-width:768px) 58vw, 100vw"),
    ],
  },
  {
    id: "crew", title: "Alongside the crew", clip: "crew",
    text: "Machines keep working while the crew gets on with block work close by. A site is many people at once.",
    tiles: [t("crewBlocks", "col-span-12", "21 / 9", "100vw")],
  },
  {
    id: "rings", title: "Handling concrete rings", clip: "rings",
    text: "The backhoe handles concrete rings beside a pit, with people on the ground close to the load.",
    tiles: [
      t("ringLower", "col-span-12 md:col-span-6", "16 / 10", "(min-width:768px) 50vw, 100vw"),
      t("ringLift", "col-span-6 md:col-span-3", "4 / 5", "(min-width:768px) 25vw, 50vw"),
      t("ringsPit", "col-span-6 md:col-span-3", "4 / 5", "(min-width:768px) 25vw, 50vw"),
    ],
  },
];

const night: Tile[] = [
  t("nightPit", "col-span-12 md:col-span-8", "16 / 10", "(min-width:768px) 66vw, 100vw"),
  t("nightBucket", "col-span-12 md:col-span-4", "4 / 3", "(min-width:768px) 33vw, 100vw"),
];
const g = "grid grid-cols-12 gap-3 md:gap-4";

export default function Documentary() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Documentary", path: "/documentary" }])} />
      <Hero small image="crewBlocks" title="Work, as it happens.">
        <p className="lead enter enter-2 !text-ink/80">Short clips and stills supplied by VMS from working sites.</p>
      </Hero>

      <nav aria-label="Chapters" className="wrap pb-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-y border-rule py-4">
          {[...chapters.map((c) => [c.id, c.title]), ["night", "Night work"]].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="link inline-block py-1">{label}</a></li>
          ))}
        </ul>
      </nav>

      {chapters.map((c) => (
        <section key={c.id} id={c.id} className="section !pt-0" aria-labelledby={`${c.id}-h`}>
          <VideoBand id={c.clip} blend="top" className="flex min-h-[64svh] items-end md:min-h-[78svh]">
            <div className="wrap w-full pb-10 md:pb-14">
              <h2 id={`${c.id}-h`} className="reveal h1 !text-[clamp(2.2rem,6vw,5rem)]">{c.title}</h2>
              <p className="reveal mt-4 max-w-[34rem] text-lg text-paper/85">{c.text}</p>
              <p className="sr-only">{clips[c.clip].alt}</p>
            </div>
          </VideoBand>
          <div className="wrap mt-6 md:mt-8">
            <Gallery tiles={c.tiles} className={g} />
          </div>
        </section>
      ))}

      <section id="night" className="section !pt-0" aria-labelledby="night-h">
        <div className="wrap">
          <div className="grid gap-4 md:grid-cols-12">
            <h2 id="night-h" className="reveal h1 !text-[clamp(2.2rem,6vw,5rem)] md:col-span-7">Night work</h2>
            <p className="reveal muted md:col-span-5 md:col-start-8">Floodlit excavation: two photographs and a short vertical clip. The clip loads only when you press play.</p>
          </div>
          <Gallery tiles={night} className={`${g} mt-8`} />
          <div className="mt-6 max-w-[16rem]"><VideoPlayer /></div>
        </div>
      </section>

      <section className="section !pt-0">
        <div className="wrap">
          <p className="lead measure">Have a site that needs this kind of work? <Link data-quote href="/contact#quote" className="link font-semibold !text-ink">Request a quote</Link> or <Link href="/services" className="link font-semibold !text-ink">see how booking works</Link>.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
