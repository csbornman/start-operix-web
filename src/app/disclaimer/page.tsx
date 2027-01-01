import type { Metadata } from "next";
import React from "react";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Tax, Engineering & Trade Safety Disclaimer",
  description:
    "Statutory tax recordkeeping disclaimer (SARS 2026/27 Gazette No. 54228, HMRC, ATO, IRS, CRA), engineering & AI estimator limits, and LOTO / CoC trade safety obligations for Operix: Quotes, CRM & Biz OS.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Tax, Engineering & Trade Safety Disclaimer"
      subtitle="Important statutory disclosures regarding SARS 2026/27 & international reference schedules, AI Site Scanner & engineering BOM estimates, illustrative ROI, and field safety."
      currentPath="/disclaimer"
    >
      <section>
        <h2>1. Not Registered Tax, Legal, or Financial Advice</h2>
        <p>
          <strong>{SITE.productName}</strong> provides operational recordkeeping
          tools — including Snap Receipt expense logging, invoicing registers,
          and structured business mileage logbooks — referencing published
          schedules such as{" "}
          <strong>SARS 2026/27 (Government Gazette No. 54228)</strong> as well
          as international reference structures for{" "}
          <strong>HMRC (UK)</strong>, <strong>ATO (Australia)</strong>,{" "}
          <strong>IRS (USA)</strong>, and <strong>CRA (Canada)</strong>.
        </p>
        <p className="mt-3">
          <strong>Statutory Notice:</strong> {SITE.legalEntity} is a software
          provider, not a registered tax practitioner, chartered accountant,
          auditor, or law firm. Tax legislation, travel allowance tables, VAT
          thresholds, and deduction rules change periodically.{" "}
          <strong>
            All final tax returns, VAT filings, and statutory submissions must
            be independently reviewed and verified by a registered tax
            practitioner or qualified accountant before filing.
          </strong>
        </p>
      </section>

      <section>
        <h2>2. Engineering, AI Site Scanner &amp; 5-Layer BOM Estimates</h2>
        <p>
          AI-assisted outputs (including the AI Site Scanner, 5-Layer Materials
          List, and Workshop Bill of Materials templates) are operational
          decision-support aids designed to speed up field quoting and do{" "}
          <strong>not</strong> constitute professional engineering design,
          structural certification, load calculation, or electrical sign-off.
          Automated computer vision and AI estimates can miss concealed wiring,
          structural defects, local building/electrical codes, or live supplier
          price movements. A qualified human operator or registered engineer
          must verify every measurement, specification, safety margin, quantity,
          and quoted price before issuing a binding quote or procuring
          materials.
        </p>
      </section>

      <section>
        <h2>3. Trade Safety, LOTO &amp; Licensed CoC Compliance</h2>
        <p>
          Tradespeople, electricians, solar installers, plumbers, builders, and
          workshop technicians using Operix remain solely responsible for site
          safety, occupational health standards, and statutory certifications:
        </p>
        <ul>
          <li>
            Always enforce physical <strong>Lockout/Tagout (LOTO)</strong>,
            isolation, testing, and PPE protocols on site.
          </li>
          <li>
            Electrical, solar/inverter, gas, plumbing, and structural works that
            require a{" "}
            <strong>licensed Certificate of Compliance (CoC)</strong> or
            registered sign-off may only be certified by appropriately licensed
            professionals under applicable national and municipal regulations.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Illustrative Savings &amp; Time-Recapture Figures</h2>
        <p>
          Examples published on {SITE.canonicalUrl} showing replacement of 4–6
          monthly apps or recovery of ~5–10 administrative hours per week are{" "}
          <strong>illustrative planning estimates only</strong>. Individual
          software consolidation savings, time savings, and business outcomes
          vary substantially depending on team size, existing tools, pricing
          tiers, and operational discipline.
        </p>
      </section>
    </LegalPageLayout>
  );
}
