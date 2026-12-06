import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions, MobileActionBar } from "@/components/Actions";
import { JsonLd, organizationLd } from "@/components/JsonLd";
import { business } from "@/lib/business";
import { QuoteDialog } from "@/components/QuoteDialog";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: "JCB Hire and Earthmoving | VMS Traders and Earth Movers",
    template: "%s | VMS Traders and Earth Movers",
  },
  description:
    "Family-run JCB backhoe hire, excavation, trenching and material handling for construction sites. Minimum booking 3 hours from ₹4,500.",
  robots: business.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#f6f5f1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={GeistSans.variable}>
      <body className="has-action-bar">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
          Skip to content
        </a>
        <Header />
        <ViewTransition>
          <main id="main">{children}</main>
        </ViewTransition>
        <Footer />
        <MobileActionBar />
        <FloatingActions />
        <QuoteDialog />
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
