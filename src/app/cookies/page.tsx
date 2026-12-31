import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE, STORAGE_KEYS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie & Local Storage Policy",
  description:
    "Zero third-party tracking scripts, zero ad pixels, and transparent first-party browser storage preferences on start-operix.shongololodigital.com.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie & Local Storage Policy"
      subtitle="Strict zero-tracking architecture: no ad pixels, no third-party analytics cookies, and only two functional first-party UI preference keys."
      currentPath="/cookies"
    >
      <section>
        <h2>1. Zero Third-Party Tracking Scripts or Ad Pixels</h2>
        <p>
          <strong>{SITE.canonicalUrl}</strong> is engineered for sub-second
          speed and visitor privacy. This site loads:
        </p>
        <ul>
          <li>
            <strong>Zero</strong> advertising pixels (no Meta, TikTok, LinkedIn,
            or Google Ads retargeting tags);
          </li>
          <li>
            <strong>Zero</strong> third-party behavioral analytics cookies; and
          </li>
          <li>
            <strong>Zero</strong> auto-loading third-party{" "}
            <code>iframe</code> video embeds (YouTube walkthrough cards open
            only when you deliberately click them).
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Strictly Necessary First-Party Browser Storage</h2>
        <p>
          To remember the visual preferences you explicitly select on this page,
          we store only two non-identifying preference keys in your
          browser&apos;s local storage (never transmitted to third-party ad
          networks):
        </p>
        <ul>
          <li>
            <code>{STORAGE_KEYS.theme}</code> — Remembers your chosen color
            theme (<code>light</code> or <code>dark</code>) to prevent screen
            flashing between visits.
          </li>
          <li>
            <code>{STORAGE_KEYS.currency}</code> — Remembers your preferred
            display currency (<code>ZAR</code> or <code>USD</code>) across
            pricing and savings views.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. External Destinations (Whop, YouTube, WhatsApp, Operix App)</h2>
        <p>
          When you voluntarily click an outbound link — such as Whop 14-day
          trial checkout, YouTube Shorts walkthroughs, WhatsApp support, or the
          Operix Web App at{" "}
          <a
            href={SITE.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-[#8A661D] underline-offset-2 opx-heading"
          >
            {SITE.appUrl}
          </a>{" "}
          — those external platforms apply their own strictly necessary session
          and security cookies under their respective policies.
        </p>
      </section>

      <section>
        <h2>4. Managing or Clearing Browser Storage</h2>
        <p>
          You can clear <code>{STORAGE_KEYS.theme}</code> and{" "}
          <code>{STORAGE_KEYS.currency}</code> at any time via your browser
          settings (&ldquo;Clear site data / local storage&rdquo;). Because this
          site uses no tracking cookies, clearing storage simply resets your
          theme and currency toggles to their defaults.
        </p>
      </section>
    </LegalPageLayout>
  );
}
