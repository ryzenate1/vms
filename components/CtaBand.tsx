import Link from "next/link";
import { ContactButtons, ContactPending } from "./Actions";
import { hasContact } from "@/lib/business";

/** Final conversion section, reused on every page. */
export function CtaBand() {
  return (
    <section className="on-ink bg-ink text-paper" aria-labelledby="cta-h">
      <div className="wrap section">
        <h2 id="cta-h" className="display max-w-[14ch]">Have a site to prepare?</h2>
        <p className="mt-8 max-w-xl text-xl text-paper/75">
          Tell us what needs to be done. We’ll help you discuss the right equipment and a quotation.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ContactButtons variant="dark" />
          <ContactPending className="!text-paper/70" />
          {!hasContact() && <Link data-quote href="/contact#quote" className="btn btn-amber">Request a Quote</Link>}
          {hasContact() && <Link data-quote href="/contact#quote" className="link text-paper/80">or request a quote</Link>}
        </div>
      </div>
    </section>
  );
}
