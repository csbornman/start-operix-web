import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing subscriptions, 14-day free trials, Zero-Spam rules, and acceptable use of Operix: Quotes, CRM & Biz OS by Nuera Wealth Code (Pty) Ltd t/a Shongololo Digital.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      subtitle="Subscription access, 14-day free trials, Zero-Spam acceptable use, intellectual property, and South African governing law."
      currentPath="/terms"
    >
      <section>
        <h2>1. Agreement &amp; Entity Details</h2>
        <p>
          By accessing <strong>{SITE.canonicalUrl}</strong> or subscribing to{" "}
          <strong>{SITE.productName}</strong> ({SITE.appUrl}), you enter into a
          binding agreement with <strong>{SITE.legalEntity}</strong> (
          {SITE.location}). If you subscribe on behalf of a business, workshop,
          or team, you warrant that you have authority to bind that entity.
        </p>
      </section>

      <section>
        <h2>2. Plans, 14-Day Free Trials &amp; Billing</h2>
        <p>
          Operix is offered under two published subscription tiers managed via
          Whop:
        </p>
        <ul>
          <li>
            <strong>Operix: Quotes, CRM &amp; Biz OS Solo</strong> — R149/mo
            (~$9/mo indicative USD display) with a 14-day free trial.
          </li>
          <li>
            <strong>Operix: Quotes, CRM &amp; Biz OS</strong> (Business &amp;
            Workshop OS) — R399/mo (~$22/mo indicative USD display) with a
            14-day free trial.
          </li>
        </ul>
        <p className="mt-3">
          Subscriptions renew automatically at the end of the 14-day free trial
          unless cancelled beforehand in your Whop portal. Indicative USD values
          are provided for international convenience; exact card settlement
          depends on Whop checkout currency and your card issuer&apos;s exchange
          rate.
        </p>
      </section>

      <section>
        <h2>3. Zero-Spam &amp; Acceptable Use Policy</h2>
        <p>
          You agree to use Operix lawfully and strictly for genuine business
          operations. The following activities are prohibited and may result in
          immediate suspension:
        </p>
        <ul>
          <li>
            <strong>Anti-Scraping &amp; Harvesting:</strong> Automated scraping,
            data mining, or harvesting of third-party directories or personal
            contact numbers.
          </li>
          <li>
            <strong>No Bulk Cold Messaging:</strong> Sending unsolicited bulk
            WhatsApp blasts, SMS spam, or unauthorized marketing campaigns.
            Operix communication workflows are restricted to{" "}
            <strong>
              permissioned transactional quotes, invoices, booking reminders,
              and job updates
            </strong>{" "}
            for clients who engaged your business.
          </li>
          <li>
            <strong>No Reverse Engineering or Abuse:</strong> Attempting to
            bypass plan limits, probe infrastructure security, or resell access
            without written authorization.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Intellectual Property &amp; Customer Content</h2>
        <p>
          All Operix software, design systems, workflows, trademarks, and brand
          assets remain the exclusive property of{" "}
          <strong>{SITE.legalEntity}</strong>. You retain full ownership of the
          quotes, invoices, client records, and operational logs you enter into
          your workspace. Bespoke agency websites or custom digital builds are
          contracted separately through{" "}
          <a
            href={SITE.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
          >
            {SITE.agencyUrl}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>5. Limitation of Liability &amp; Governing Law</h2>
        <p>
          Operix is provided on an &ldquo;as-available&rdquo; basis. To the
          maximum extent permitted by law, {SITE.legalEntity} is not liable for
          indirect, incidental, or consequential damages, tax penalties, or
          site-safety losses arising from unverified calculations or field
          operations. These Terms are governed by the laws of the{" "}
          <strong>Republic of South Africa</strong>, with jurisdiction in the
          competent courts of Gauteng, South Africa.
        </p>
      </section>
    </LegalPageLayout>
  );
}
