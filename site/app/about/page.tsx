import { Lineage } from "@/components/Lineage";
import { Pricing } from "@/components/Pricing";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { Picture } from "@/components/Picture";
import { business } from "@/lib/business";
import { Hero } from "@/components/Hero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About VMS: A Family-Run Earthmoving Business",
  description: "VMS Traders and Earth Movers is a family-run JCB and earthmoving business founded by M. Settu, with S. Dhanush now involved in running it.",
  path: "/about",
});

export default function About() {
  const d = business.nextGeneration;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <Hero small image="loaderBricks" title="A name carried forward.">
        <p className="lead enter enter-2 !text-ink/80">VMS is a family business. The name is three initials: V, M and S, for S. Dhanush’s great-grandfather, grandfather and father.</p>
      </Hero>

      <section className="section !pt-6"><div className="wrap"><Lineage /></div></section>

      <section className="section" aria-labelledby="people-h">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <h2 id="people-h" className="h2 lg:col-span-5">The people behind the machines.</h2>
          <div className="space-y-12 lg:col-span-7">
            <div className="border-t border-ink pt-6">
              <h3 className="h3">{business.founder.name}</h3>
              <p className="muted">{business.founder.role}</p>
              <p className="mt-4 measure">{business.founder.name} started VMS Traders and Earth Movers and owns it today.</p>
            </div>
            <div className="border-t border-ink pt-6">
              <h3 className="h3">{d.name}</h3>
              <p className="muted">{d.role ?? "Next generation"}</p>
              <p className="mt-4 measure">
                {d.name} is {business.founder.name}’s son. He is involved in the business and is helping continue and develop his father’s work.
                {d.education ? ` ${d.education}` : ""}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="frame lg:col-span-7"><Picture id="fence" ratio="16 / 10" sizes="(min-width:1024px) 58vw, 100vw" /></div>
          <div className="lg:col-span-5">
            <h2 id="how-h" className="h2 !text-[clamp(1.8rem,3.4vw,2.8rem)]">What you can expect.</h2>
            <p className="lead mt-5">Clear pricing, a real JCB on your site, and a family name behind the work.</p>
          </div>
        </div>
      </section>

      <Pricing />
      <CtaBand />
    </>
  );
}
