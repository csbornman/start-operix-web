import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE, STORAGE_KEYS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie & Acceptable Use Policy (AUP)",
  description:
    "Zero third-party tracking scripts, zero ad pixels, transparent first-party browser storage preferences, and Zero-Spam Acceptable Use Policy for Operix: Quotes, CRM & Biz OS.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie & Acceptable Use Policy (AUP)"
      subtitle="Strict zero-tracking architecture (no ad pixels or third-party analytics cookies), two functional first-party UI preference keys, and our Zero-Spam Acceptable Use Policy."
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
            className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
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

      <section>
        <h2>5. Acceptable Use Policy (AUP) &amp; Zero-Spam Standard</h2>
        <p>
          All visitors and subscribers of <strong>{SITE.productName}</strong>{" "}
          operated by <strong>{SITE.legalEntity}</strong> must comply with this
          Acceptable Use Policy:
        </p>
        <ul>
          <li>
            <strong>Zero-Spam Messaging:</strong> WhatsApp, email, and client
            alert features may only be used for permissioned transactional
            communications (quotes, invoices, job updates, and booking
            confirmations) with clients who engaged your business. Unsolicited
            bulk blasts and cold spam are strictly prohibited.
          </li>
          <li>
            <strong>Anti-Scraping &amp; Lawful Use:</strong> Automated
            scraping, harvesting of third-party contact lists, credential
            sharing, unauthorized reselling, or security probing are prohibited
            and may result in immediate account suspension.
          </li>
          <li>
            <strong>Reporting Violations:</strong> Report suspected abuse or
            policy violations to{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
            >
              {SITE.email}
            </a>
            .
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
