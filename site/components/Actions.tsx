import { business, hasContact, telHref, whatsappHref } from "@/lib/business";
import { ChatIcon, PhoneIcon } from "./Icons";


/** Call + WhatsApp buttons. Render only the channels that are confirmed in lib/business.ts. */
export function ContactButtons({ variant = "light" }: { variant?: "light" | "dark" }) {
  const tel = telHref();
  const wa = whatsappHref("Hello VMS, I'd like a JCB quotation.");
  if (!tel && !wa) return null;
  return (
    <div className="flex flex-wrap gap-3">
      {tel && (
        <a className="btn btn-amber" href={tel}>
          <PhoneIcon /> Call VMS
        </a>
      )}
      {wa && (
        <a className={`btn ${variant === "dark" ? "btn-line" : "btn-wa"}`} href={wa} rel="noopener">
          <ChatIcon /> WhatsApp us
        </a>
      )}
    </div>
  );
}

/** Shown wherever contact buttons would be, until a number is confirmed. */
export function ContactPending({ className = "" }: { className?: string }) {
  if (hasContact()) return null;
  return (
    <p className={`muted ${className}`}>
      Phone and WhatsApp details are being set up. Please check back shortly.
    </p>
  );
}

/** Mobile sticky bar: Get a quote is always there; Call / WhatsApp join it once confirmed. */
export function MobileActionBar() {
  const tel = telHref();
  const wa = whatsappHref("Hello VMS, I'd like a JCB quotation.");
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 p-2.5 backdrop-blur md:hidden" role="region" aria-label="Quick contact">
      <div className="mx-auto flex max-w-md gap-2">
        <a data-quote href="/contact/#quote" className="btn btn-amber flex-[1.4]">Get a quote</a>
        {tel && <a className="btn btn-ink flex-1" href={tel} aria-label={`Call ${business.shortName}`}><PhoneIcon /> Call</a>}
        {wa && <a className="btn btn-wa flex-1" href={wa} rel="noopener" aria-label="WhatsApp"><ChatIcon /></a>}
      </div>
    </div>
  );
}

/** Desktop floating controls. The quote pill is always visible; round call/WhatsApp buttons appear once numbers are confirmed. */
export function FloatingActions() {
  const tel = telHref();
  const wa = whatsappHref("Hello VMS, I'd like a JCB quotation.");
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
      {tel && <a href={tel} aria-label={`Call ${business.shortName}`} className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper shadow-lg transition-transform hover:scale-105"><PhoneIcon /></a>}
      {wa && <a href={wa} rel="noopener" aria-label="Chat on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#0e7a3f] text-white shadow-lg transition-transform hover:scale-105"><ChatIcon /></a>}
      <a data-quote href="/contact/#quote" className="btn btn-amber !min-h-14 shadow-lg">Get a quote</a>
    </div>
  );
}
