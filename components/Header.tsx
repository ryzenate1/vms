"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { business, nav, telHref } from "@/lib/business";

export function Header() {
  const pathname = usePathname();
  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="wrap relative flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        {/* Mobile: centred in the bar. Desktop: back in normal flow on the left. */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 no-underline md:static md:translate-x-0 md:translate-y-0"
          aria-label={`${business.name} — home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/vms-logo.webp" alt={business.name} width={640} height={154} className="h-9 w-auto md:h-11" />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={current(n.href) ? "page" : undefined}
                  className={`text-[0.95rem] no-underline transition-colors hover:text-ink ${current(n.href) ? "text-ink font-semibold" : "text-grey"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4 md:ml-0">
          {business.phone && (
            <a href={telHref()!} className="hidden whitespace-nowrap text-[0.95rem] font-semibold no-underline lg:inline">{business.phone.display}</a>
          )}
          {/* On mobile the sticky action bar carries the quote CTA, keeping the bar free for the centred logo. */}
          <Link data-quote href="/contact#quote" className="btn btn-ink hidden !min-h-11 !px-5 !text-[0.92rem] md:inline-flex">
            Request a Quote
          </Link>

          {/* Mobile menu: native <details>, so it works before/without JS. key resets it on navigation. */}
          <details className="menu md:hidden" key={pathname}>
            <summary aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-rule">
              <span aria-hidden="true" className="flex flex-col gap-[6px]">
                <span className="bar-a block h-[2px] w-5 bg-ink" />
                <span className="bar-b block h-[2px] w-5 bg-ink" />
              </span>
            </summary>
            <nav aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-rule bg-paper">
              <ul className="wrap py-3">
                {nav.map((n) => (
                  <li key={n.href} className="border-t border-rule first:border-0">
                    <Link
                      href={n.href}
                      aria-current={current(n.href) ? "page" : undefined}
                      className="flex min-h-14 items-center text-2xl font-semibold tracking-tight no-underline"
                    >
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
