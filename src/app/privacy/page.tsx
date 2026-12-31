import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy (POPIA & GDPR)",
  description:
    "How Nuera Wealth Code (Pty) Ltd trading as Shongololo Digital protects personal and business data across start-operix.shongololodigital.com and Operix: Quotes, CRM & Biz OS.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy (POPIA & GDPR)"
      subtitle="Data sovereignty, zero data trading, transient camera/portrait processing, and your statutory privacy rights under POPIA (South Africa) and GDPR."
      currentPath="/privacy"
    >
      <section>
        <h2>1. Responsible Party &amp; Scope</h2>
        <p>
          This Privacy Policy governs how <strong>{SITE.legalEntity}</strong>{" "}
          (based in {SITE.location}) collects, processes, and safeguards
          information across <strong>{SITE.canonicalUrl}</strong> and the{" "}
          <strong>{SITE.productName}</strong> platform (
          <a
            href={SITE.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline decoration-[#8A661D] underline-offset-2 opx-heading"
          >
            {SITE.appUrl}
          </a>
          ). We operate in alignment with South Africa&apos;s{" "}
          <strong>
            Protection of Personal Information Act, 2013 (POPIA)
          </strong>{" "}
          and the European Union / UK{" "}
          <strong>General Data Protection Regulation (GDPR)</strong>.
        </p>
      </section>

      <section>
        <h2>2. Data Sovereignty &amp; Zero Data Trading</h2>
        <p>
          Your business records, customer lists, quotes, invoices, receipts, and
          mileage entries belong to you.{" "}
          <strong>
            We never sell, rent, broker, or trade personal or business data to
            data brokers, advertisers, or lead-resale networks.
          </strong>
        </p>
        <ul>
          <li>
            <strong>Sales Site Minimalism:</strong> This marketing site (
            {SITE.canonicalUrl}) loads zero third-party ad pixels, zero
            behavioral tracking scripts, and zero cross-site cookies.
          </li>
          <li>
            <strong>Platform Account Data:</strong> When you subscribe via Whop
            and sign in at {SITE.appUrl}, we process only the account, billing
            status, and workspace records necessary to deliver the service.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Transient Camera, Document &amp; Portrait Processing</h2>
        <p>
          Operix includes mobile camera workflows such as{" "}
          <strong>Snap Receipt</strong>, <strong>AI Site Scanner</strong>, and{" "}
          <strong>60-Style Lookbook &amp; Try-On</strong>:
        </p>
        <ul>
          <li>
            Camera captures and salon/try-on portraits are processed transiently
            to perform the user-requested extraction, estimate, or style preview
            and are not used to build biometric surveillance profiles or sold to
            third parties.
          </li>
          <li>
            Receipt images or job site attachments you explicitly save to a job
            or expense log remain under your workspace control and can be
            exported or deleted by your account administrator.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Payment Processing &amp; Infrastructure Processors</h2>
        <p>
          Subscription checkout, trial management, and recurring billing are
          handled securely by <strong>Whop</strong>. {SITE.legalEntity} does not
          store your raw payment card numbers on our servers. When you click a
          Whop checkout link, Whop processes your payment details under its own
          privacy and PCI-DSS security controls.
        </p>
      </section>

      <section>
        <h2>5. Your POPIA &amp; GDPR Rights</h2>
        <p>
          Subject to applicable law, you may request access to, correction of,
          export of, or deletion of your personal information, or object to
          specific processing activities. To exercise your rights or reach our
          Information Officer, contact:
        </p>
        <ul>
          <li>
            Email:{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-semibold underline decoration-[#8A661D] underline-offset-2 opx-heading"
            >
              {SITE.email}
            </a>
          </li>
          <li>
            WhatsApp / Phone:{" "}
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[#8A661D] underline-offset-2 opx-heading"
            >
              {SITE.phoneDisplay}
            </a>
          </li>
          <li>Physical Region: {SITE.location}</li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
