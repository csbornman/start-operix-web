import type { Metadata, Viewport } from "next";
import React from "react";
import "./globals.css";
import { AssetSlot } from "@/components/AssetSlot";
import { GooglePlayToastHost } from "@/components/GooglePlayBadge";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE } from "@/lib/site-config";

const THEME_INIT_SCRIPT = `(function(){try{var k="opx-theme";var s=window.localStorage.getItem(k);var d=s==="dark"?true:s==="light"?false:!(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFDF9" },
    { media: "(prefers-color-scheme: dark)", color: "#07090E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.canonicalUrl),
  title: {
    default: "Operix: Quotes, CRM & Biz OS | 14-Day Free Trial",
    template: "%s | Operix: Quotes, CRM & Biz OS",
  },
  description:
    "Quotes, CRM, Snap Receipt, SARS 2026/27 reference mileage logbook, AI Site Scanner, and Google Discovery in one Biz OS for trades, workshops, salons, and solo operators. Start a 14-day free trial.",
  applicationName: SITE.productName,
  authors: [{ name: SITE.legalEntity, url: SITE.agencyUrl }],
  creator: SITE.legalEntity,
  publisher: SITE.legalEntity,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE.canonicalUrl,
    siteName: SITE.productName,
    title: "Operix: Quotes, CRM & Biz OS — 14-Day Free Trial",
    description:
      "Quotes, CRM, Receipts, Mileage & Google Discovery — All in One Biz OS for trades, workshops, salons, and solo operators.",
    images: [
      {
        url: "/assets/og-start-operix.png",
        width: 1200,
        height: 630,
        alt: "Operix: Quotes, CRM & Biz OS by Nuera Wealth Code (Pty) Ltd trading as Shongololo Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Operix: Quotes, CRM & Biz OS — 14-Day Free Trial",
    description:
      "Replace 4–6 separate business apps with one mobile-first Biz OS for quotes, CRM, receipts, mileage, and workshop workflows.",
    images: ["/assets/og-start-operix.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased selection:bg-[#C8A24A]/30 selection:text-[color:var(--opx-heading)]">
        <PreferencesProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:border focus:border-[#8A661D] focus:bg-[linear-gradient(135deg,#9E7827_0%,#C8A24A_48%,#8A661D_100%)] focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-[#07090E] focus:shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            Skip to main content
          </a>
          <SiteHeader
            crest={
              <AssetSlot
                name="crest-shongololo.png"
                priority
                imgClassName="h-10 w-10 shrink-0 rounded-lg object-contain"
              />
            }
          />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter
            crest={
              <AssetSlot
                name="crest-shongololo.png"
                imgClassName="h-10 w-10 shrink-0 rounded-lg object-contain"
              />
            }
          />
          <GooglePlayToastHost />
        </PreferencesProvider>
      </body>
    </html>
  );
}
