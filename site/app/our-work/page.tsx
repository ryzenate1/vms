import { Gallery, type Tile } from "@/components/Gallery";
import { VideoPlayer } from "@/components/VideoPlayer";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { video } from "@/lib/media";
import { Hero } from "@/components/Hero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work: JCB Excavation on Real Sites",
  description: "Photographs and video of our JCB backhoe loaders digging, trenching and handling material on working construction sites.",
  path: "/our-work",
});

const g = "grid grid-cols-12 gap-3 md:gap-4";

const wall: Tile[] = [
  { id: "hero", className: "col-span-12 md:col-span-8", ratio: "3 / 2", sizes: "(min-width:768px) 66vw, 100vw" },
  { id: "cab", className: "col-span-12 md:col-span-4", ratio: "4 / 5", sizes: "(min-width:768px) 33vw, 100vw" },
  { id: "bucket", className: "col-span-6 md:col-span-4", ratio: "4 / 3", sizes: "(min-width:768px) 33vw, 50vw" },
  { id: "raised", className: "col-span-6 md:col-span-4", ratio: "4 / 3", sizes: "(min-width:768px) 33vw, 50vw" },
  { id: "wall", className: "col-span-12 md:col-span-4", ratio: "4 / 3", sizes: "(min-width:768px) 33vw, 100vw" },
];
const loader: Tile[] = [
  { id: "aggregate", className: "col-span-12 md:col-span-7", ratio: "16 / 10", sizes: "(min-width:768px) 58vw, 100vw" },
  { id: "fence", className: "col-span-6 md:col-span-5", ratio: "4 / 3", sizes: "(min-width:768px) 42vw, 50vw" },
  { id: "track", className: "col-span-6 md:col-span-12", ratio: "21 / 9", sizes: "100vw" },
];
const foundation: Tile[] = [
  { id: "ring", className: "col-span-12 md:col-span-6", ratio: "16 / 10", sizes: "(min-width:768px) 50vw, 100vw" },
  { id: "foundation", className: "col-span-6 md:col-span-3", ratio: "4 / 5", sizes: "(min-width:768px) 25vw, 50vw" },
  { id: "blockwall", className: "col-span-6 md:col-span-3", ratio: "4 / 5", sizes: "(min-width:768px) 25vw, 50vw" },
];
const frames: Tile[] = [
  { id: "backhoeTip", className: "col-span-12 md:col-span-7", ratio: "16 / 10", sizes: "(min-width:768px) 58vw, 100vw" },
  { id: "loaderTilt", className: "col-span-12 md:col-span-5", ratio: "4 / 3", sizes: "(min-width:768px) 42vw, 100vw" },
  { id: "ringLift", className: "col-span-12 md:col-span-5", ratio: "4 / 3", sizes: "(min-width:768px) 42vw, 100vw" },
  { id: "ringsPit", className: "col-span-12 md:col-span-7", ratio: "16 / 10", sizes: "(min-width:768px) 58vw, 100vw" },
];
const night: Tile[] = [
  { id: "nightPit", className: "col-span-12 md:col-span-8", ratio: "16 / 10", sizes: "(min-width:768px) 66vw, 100vw" },
  { id: "nightBucket", className: "col-span-12 md:col-span-4", ratio: "4 / 3", sizes: "(min-width:768px) 33vw, 100vw" },
];

function Group({ id, title, text, children }: { id: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule py-16 md:py-24" aria-labelledby={id}>
      <div className="wrap">
        <div className="mb-10 grid gap-4 md:grid-cols-12">
          <h2 id={id} className="h2 !text-[clamp(1.75rem,3.4vw,2.75rem)] md:col-span-6">{title}</h2>
          <p className="muted md:col-span-5 md:col-start-8">{text}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function OurWork() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Our Work", path: "/our-work" }])} />
      <Hero small image="ringLower" title="Real sites. Real work.">
        <p className="lead enter enter-2 !text-ink/80">Photographs and footage supplied by VMS from working sites. Where several frames show one dig from different angles, they are grouped together.</p>
      </Hero>

      <Group id="wall-h" title="Digging beside a block wall" text="Five frames of one dig from different angles: the backhoe working along a fence beside a concrete block trench.">
        <Gallery tiles={wall} className={g} />
      </Group>
      <Group id="loader-h" title="Loader work with aggregate" text="The front loader moving aggregate and other material on red-earth sites.">
        <Gallery tiles={loader} className={g} />
      </Group>
      <Group id="found-h" title="Around concrete rings and foundations" text="Excavating around a concrete ring, and a backhoe beside a freshly built block wall.">
        <Gallery tiles={foundation} className={g} />
      </Group>
      <Group id="frames-h" title="Frames from our site footage" text="Stills taken from video of our machines at work: digging, hauling and handling concrete rings.">
        <Gallery tiles={frames} className={g} />
      </Group>
      <Group id="night-h" title="Working through the night" text="Floodlit excavation: two photographs and a short clip.">
        <Gallery tiles={night} className={g} />
        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4"><VideoPlayer /></div>
          <p className="muted md:col-span-5 md:col-start-6">{video.caption}. The video loads only when you press play.</p>
        </div>
      </Group>
      <CtaBand />
    </>
  );
}
