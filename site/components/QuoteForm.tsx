"use client";

import { useState } from "react";
import { business, hasContact, web3formsKey, whatsappHref } from "@/lib/business";

const WORK = ["JCB backhoe hire", "Excavation or trenching", "Earth or material handling", "Not sure yet"];
type Status = "idle" | "sending" | "sent" | "handoff" | "error";

function message(v: Record<string, string>) {
  return [
    `Hello ${business.shortName}, I'd like a JCB quotation.`,
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Work location: ${v.location}`,
    `Type of work: ${v.work}`,
    v.date && `Preferred date: ${v.date}`,
    v.details && `Details: ${v.details}`,
  ].filter(Boolean).join("\n");
}

/**
 * Quote request. Delivery is real or nothing:
 *  - Web3Forms key set  -> emails the owner; "sent" is shown ONLY after the service returns success:true.
 *  - WhatsApp set       -> opens WhatsApp with the details pre-filled (nothing is "sent" until the visitor presses send there).
 *  - neither            -> honest not-connected state, no fake success.
 */
export function QuoteForm({ idPrefix = "q", onDone }: { idPrefix?: string; onDone?: () => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const connected = Boolean(web3formsKey) || Boolean(whatsappHref());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = Object.fromEntries(["name", "phone", "location", "work", "date", "details"].map((k) => [k, String(f.get(k) ?? "").trim()]));
    if (!v.name || !v.location) return setError("Please add your name and the work location."), setStatus("error");
    if (v.phone.replace(/\D/g, "").length < 8) return setError("Please add a phone number we can call, with at least 8 digits."), setStatus("error");
    setError("");

    if (web3formsKey) {
      setStatus("sending");
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `New JCB quote request from ${v.name}`,
            from_name: `${business.shortName} website`,
            name: v.name, phone: v.phone, location: v.location, work: v.work, date: v.date, details: v.details,
            botcheck: f.get("botcheck") ?? "",
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (res.ok && data.success === true) {
          setSentTo(v.phone);
          setStatus("sent");
          return;
        }
        setError(`We couldn't send your request${data.message ? ` (${data.message})` : ""}. ${whatsappHref() ? "Please use WhatsApp instead." : "Please try again."}`);
      } catch {
        setError(`We couldn't reach the server. ${whatsappHref() ? "Please use WhatsApp instead." : "Check your connection and try again."}`);
      }
      setStatus("error");
      return;
    }
    const wa = whatsappHref(message(v));
    if (wa) {
      window.open(wa, "_blank", "noopener");
      setStatus("handoff");
      return;
    }
    setError("Online requests are not connected yet.");
    setStatus("error");
  }

  if (status === "sent")
    return (
      <div role="status" className="card p-8">
        <h3 className="h3">Request sent.</h3>
        <p className="muted mt-3 measure">We have your details and will contact you on {sentTo}.</p>
        {onDone && <button type="button" className="btn btn-ink mt-6" onClick={onDone}>Close</button>}
      </div>
    );
  if (status === "handoff")
    return (
      <div role="status" className="card p-8">
        <h3 className="h3">Finish in WhatsApp.</h3>
        <p className="muted mt-3 measure">WhatsApp opened with your details filled in. Your request is only sent once you press send there.</p>
        {onDone && <button type="button" className="btn btn-ink mt-6" onClick={onDone}>Close</button>}
      </div>
    );

  const field = "mt-2 block w-full min-h-12 rounded-[10px] border border-ink/25 bg-white px-4 text-base";
  const id = (n: string) => `${idPrefix}-${n}`;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby={id("note")}>
      <label className="block" htmlFor={id("name")}>Your name<input id={id("name")} name="name" autoComplete="name" required className={field} /></label>
      <label className="block" htmlFor={id("phone")}>Phone number<input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} /></label>
      <label className="block sm:col-span-2" htmlFor={id("loc")}>Work location<input id={id("loc")} name="location" autoComplete="street-address" required className={field} placeholder="Area or site address" /></label>
      <label className="block" htmlFor={id("work")}>Type of work
        <select id={id("work")} name="work" className={field}>{WORK.map((w) => <option key={w}>{w}</option>)}</select>
      </label>
      <label className="block" htmlFor={id("date")}>Preferred date (optional)<input id={id("date")} name="date" type="date" className={field} /></label>
      <label className="block sm:col-span-2" htmlFor={id("details")}>Anything else we should know (optional)
        <textarea id={id("details")} name="details" rows={3} className={`${field} py-3`} />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending" || !connected} className="btn btn-amber disabled:opacity-60">
          {status === "sending" ? "Sending…" : web3formsKey ? "Send request" : "Continue in WhatsApp"}
        </button>
        <p id={id("note")} className="muted mt-3 text-sm">
          {web3formsKey
            ? "We use your details only to reply to this request."
            : connected
              ? "This opens WhatsApp with your details filled in. Nothing is sent until you press send there."
              : "Online requests will open once our phone or WhatsApp number is connected."}
        </p>
        <p role="alert" className="mt-2 font-semibold text-oxide">{error}</p>
        {status === "error" && whatsappHref() && web3formsKey && (
          <p className="mt-2"><a className="link font-semibold" href={whatsappHref("Hello VMS, I'd like a JCB quotation.")!} rel="noopener">Message us on WhatsApp instead</a></p>
        )}
        {!connected && hasContact() === false && null}
      </div>
    </form>
  );
}
