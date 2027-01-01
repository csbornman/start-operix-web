import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund Policy, Free Trial & Cancellations",
  description:
    "Clear 14-day free trial terms, self-service cancellation in Whop, renewal rules, and billing support for Operix: Quotes, CRM & Biz OS by Nuera Wealth Code (Pty) Ltd t/a Shongololo Digital.",
  alternates: {
    canonical: "/refunds",
  },
};

export default function RefundsPage() {
  return (
    <LegalPageLayout
      title="Refund Policy, Free Trial & Cancellations"
      subtitle="Transparent 14-day free trial terms, anytime self-service cancellation inside Whop, and direct human billing support."
      currentPath="/refunds"
    >
      <section>
        <h2>1. 14-Day Free Trial Structure</h2>
        <p>
          Both <strong>Operix: Quotes, CRM &amp; Biz OS Solo</strong> (R149/mo ·
          ~$9/mo) and <strong>Operix: Quotes, CRM &amp; Biz OS</strong>{" "}
          (Business &amp; Workshop OS, R399/mo · ~$22/mo) include a full{" "}
          <strong>14-day free trial</strong> via verified Whop checkout. This
          window lets you test quoting, CRM, receipts, mileage, and workshop
          features in your real operation before your first monthly charge.
        </p>
      </section>

      <section>
        <h2>2. Cancel Anytime in Whop (No Lock-In Contracts)</h2>
        <ul>
          <li>
            You may cancel your trial or active monthly subscription at any time
            directly inside your <strong>Whop</strong> member dashboard — no
            retention phone calls or lock-in contracts.
          </li>
          <li>
            <strong>Trial Cancellation:</strong> If you cancel before the 14-day
            free trial expires, no recurring monthly subscription fee is billed.
          </li>
          <li>
            <strong>Active Subscription Cancellation:</strong> Cancelling stops
            all future monthly renewals immediately, while your workspace
            remains accessible through the end of the current billing period.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Refund Eligibility &amp; Duplicate Charge Protection</h2>
        <p>
          Because every new subscriber receives an unrestricted 14-day free
          trial prior to billing, completed monthly renewal charges are
          generally non-refundable once the renewal billing cycle has commenced.
          However, we treat every billing concern fairly and will promptly
          investigate and refund verified cases of:
        </p>
        <ul>
          <li>Accidental duplicate charges on the same account;</li>
          <li>
            Verified technical billing errors where cancellation was completed
            in Whop prior to renewal; or
          </li>
          <li>
            Statutory cooling-off or consumer protection remedies applicable
            under South African Consumer Protection Act (CPA) or local mandatory
            consumer law.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. How to Request Billing Assistance</h2>
        <p>
          If you experience any checkout, plan-switching, or billing issue,
          please reach out within 7 days of the charge with your Whop receipt
          email so we can resolve it quickly:
        </p>
        <ul>
          <li>
            Email:{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
            >
              {SITE.email}
            </a>
          </li>
          <li>
            WhatsApp Support:{" "}
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
            >
              {SITE.phoneDisplay}
            </a>
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
