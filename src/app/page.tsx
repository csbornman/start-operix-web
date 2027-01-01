import Link from "next/link";
import React from "react";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  FileText,
  Globe,
  Landmark,
  Lock,
  MessageCircle,
  Mic,
  Palette,
  Play,
  Radar,
  Receipt,
  Route,
  Scale,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { AssetSlot } from "@/components/AssetSlot";
import {
  CurrencySelectorBar,
  PlanPriceDisplay,
  SavingsComparisonPanel,
} from "@/components/CurrencyDisplays";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import {
  LEGAL_ROUTES,
  OPERIX_MODULES,
  PLANS,
  SITE,
  WALKTHROUGHS,
  type ModuleIconName,
} from "@/lib/site-config";

const MODULE_ICONS: Record<
  ModuleIconName,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  radar: Radar,
  "file-text": FileText,
  landmark: Landmark,
  receipt: Receipt,
  globe: Globe,
  route: Route,
  scan: ScanLine,
  palette: Palette,
  clipboard: ClipboardList,
  mic: Mic,
};

const SOFTWARE_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.productName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Android, iOS",
  url: SITE.canonicalUrl,
  description:
    "All-in-one Quotes, CRM, Snap Receipt, reference mileage logbook, workshop BOM, AI Site Scanner, and Google Discovery Biz OS for trades, workshops, salons, and solo operators.",
  publisher: {
    "@type": "Organization",
    name: SITE.legalEntity,
    url: SITE.agencyUrl,
  },
  offers: [
    {
      "@type": "Offer",
      name: "Operix: Quotes, CRM & Biz OS Solo",
      price: "149",
      priceCurrency: "ZAR",
      url: "https://whop.com/checkout/plan_RsroB6pXEWZSD",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Operix: Quotes, CRM & Biz OS",
      price: "399",
      priceCurrency: "ZAR",
      url: "https://whop.com/checkout/plan_NJSgS75NX8KbF",
      availability: "https://schema.org/InStock",
    },
  ],
};

const SERIALIZED_JSON_LD = JSON.stringify(SOFTWARE_APPLICATION_JSON_LD).replace(
  /</g,
  "\\u003c"
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: SERIALIZED_JSON_LD }}
      />

      {/* Hero Section */}
      <section className="relative overflow-x-clip border-b opx-border opx-canvas">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="opx-gold-badge inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Built for Trades, Workshops, Salons &amp; Solo Operators</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight opx-heading sm:text-5xl sm:leading-[1.08]">
                Quotes, CRM, Receipts, Mileage &amp; Google Discovery — All in
                One Biz OS
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed opx-body sm:text-lg">
                Stop juggling scattered spreadsheets, paper slips, and 4–6
                separate subscriptions. Run leads, quoting, invoicing, Snap
                Receipt capture, SARS 2026/27 mileage logs, and workshop
                estimating from one fast workspace on Web, Android, and iOS.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-start">
                <Link
                  href="#pricing"
                  className="opx-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 text-base sm:w-auto"
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </Link>
                <GooglePlayBadge fullWidthMobile />
                <Link
                  href="#walkthroughs"
                  className="opx-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 text-base sm:w-auto"
                >
                  <Play
                    className="h-4 w-4 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                    aria-hidden="true"
                  />
                  <span>Watch 30s Trade Walkthroughs</span>
                </Link>
              </div>

              <p className="mt-4 break-words text-xs font-medium opx-body sm:text-sm">
                {SITE.trustMicrocopy}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t opx-border pt-5 sm:grid-cols-3">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold opx-heading">
                    Zero Ad Pixels
                  </p>
                  <p className="mt-0.5 text-xs opx-body">
                    POPIA &amp; GDPR aligned
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold opx-heading">
                    ZAR &amp; USD Ready
                  </p>
                  <p className="mt-0.5 text-xs opx-body">
                    Verified Whop trials
                  </p>
                </div>
                <div className="col-span-2 min-w-0 sm:col-span-1">
                  <p className="text-sm font-extrabold opx-heading">
                    SARS 2026/27 &amp; Global
                  </p>
                  <p className="mt-0.5 text-xs opx-body">
                    Structured logbooks
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <AssetSlot
                name="hero-operix-ui.webp"
                variant="hero"
                priority
                caption="Operix Command Dashboard — open leads, pending quotes, unbilled time & cleared revenue at operix.shongololodigital.com"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What You Get When You Pay */}
      <section
        id="what-you-get"
        className="scroll-mt-24 border-b opx-border opx-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="min-w-0 max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                What You Get Inside Operix
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
                Everything Inside Operix — Two Clear Plans, Zero Hidden Add-Ons
              </h2>
              <p className="mt-3 text-base leading-relaxed opx-body">
                Solo covers all 7 core operator modules from leads to tax packs.
                Business &amp; Workshop OS unlocks the complete 10-module suite
                with AI Site Scanner, 60-Style Lookbook, and multi-user crew
                dispatch.
              </p>
            </div>
            <CurrencySelectorBar />
          </div>

          {/* Compact 2-Plan Quick Compare (full itemized list stays in #pricing) */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex min-w-0 flex-col justify-between gap-5 overflow-hidden rounded-2xl border p-5 sm:p-6 ${
                  plan.featured
                    ? "opx-gold-accent-card opx-canvas shadow-md"
                    : "opx-border opx-canvas"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                      {plan.audience}
                    </span>
                    {plan.badge ? (
                      <span className="opx-gold-badge rounded-full px-3 py-0.5 text-xs font-bold">
                        {plan.badge}
                      </span>
                    ) : (
                      <span className="rounded-full border opx-border opx-surface px-3 py-0.5 text-xs font-bold opx-heading">
                        7 Core Modules
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold opx-heading sm:text-xl">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-sm opx-body">{plan.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-4 border-t opx-border pt-4">
                    <PlanPriceDisplay planId={plan.id} />
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-semibold opx-body">
                    {plan.id === "solo"
                      ? "Includes all 7 Solo & Business modules below"
                      : "Includes all 10 modules + AI Site Scanner & team dispatch"}
                  </p>
                  <a
                    href={plan.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      plan.featured ? "opx-btn-primary" : "opx-btn-secondary"
                    } inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm sm:w-auto`}
                  >
                    <span>
                      Start Free Trial (
                      {plan.id === "solo" ? "Solo" : "Business OS"})
                    </span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Complete 10-Module Directory */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                  Complete Functions &amp; Modules Directory
                </p>
                <h3 className="mt-1.5 text-xl font-extrabold tracking-tight opx-heading sm:text-2xl">
                  Everything Inside Operix (10 Integrated Modules)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-[#FAF6EE] px-3 py-1 font-bold text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]">
                  Solo &amp; Business (7)
                </span>
                <span className="opx-gold-badge inline-flex items-center rounded-full px-3 py-1 font-bold">
                  Business &amp; Workshop OS (3)
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {OPERIX_MODULES.map((mod) => {
                const Icon = MODULE_ICONS[mod.icon];
                const isBusinessOnly =
                  mod.planBadge === "Business & Workshop OS";
                return (
                  <article
                    key={mod.id}
                    className={`flex min-w-0 gap-3.5 overflow-hidden rounded-2xl border p-4 transition-colors sm:gap-4 sm:p-5 ${
                      mod.featured
                        ? "opx-gold-accent-card opx-canvas shadow-sm"
                        : "opx-border opx-canvas hover:border-[#9E7827]/80"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        mod.featured || isBusinessOnly
                          ? "opx-gold-surface"
                          : "opx-border opx-surface text-[#9E7827] dark:text-[#C8A24A]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold tracking-wider text-[#9E7827] dark:text-[#C8A24A]">
                          MODULE {mod.number}
                          {mod.featured ? " • CORE PIPELINE" : ""}
                        </span>
                        <span
                          className={
                            isBusinessOnly
                              ? "opx-gold-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                              : "inline-flex items-center rounded-full border border-[#CBD5E1] bg-[#FAF6EE] px-2.5 py-0.5 text-[11px] font-bold text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F8FAFC]"
                          }
                        >
                          {mod.planBadge}
                        </span>
                      </div>

                      <h4 className="mt-1.5 text-base font-extrabold leading-snug opx-heading">
                        {mod.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed opx-body">
                        {mod.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Expanded Click-to-Zoom App Screenshots */}
          <div className="mt-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                Real Operix Interface
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-tight opx-heading sm:text-2xl">
                Inspect Live App Screens — Click Any View to Expand
              </h3>
              <p className="mt-1.5 text-sm opx-body">
                Every screen below is captured directly from Operix with zero
                mocked placeholders. Tap any preview to inspect details full
                size.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <AssetSlot
                name="shot-quotes.webp"
                variant="module"
                caption="Branded 30-day quotes, estimates, proforma & instant invoice conversion"
              />
              <AssetSlot
                name="shot-receipts.webp"
                variant="module"
                caption="Finance & Tax workspace with Snap Business Receipt, CSV/PDF tax packs & SARS 2026/27 engine"
              />
              <AssetSlot
                name="shot-scanner.webp"
                variant="module"
                caption="AI Site Scanner with Trade Diagnostic, Visual Style Matcher & 30km regional supplier radar"
              />
              <AssetSlot
                name="shot-discovery.webp"
                variant="module"
                caption="Google & Public Page discovery with 100% Anti-Spam Readiness Gate, QR code & review booster"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5-Trade Walkthrough Strip (Zero Iframe Facade Cards) */}
      <section
        id="walkthroughs"
        className="scroll-mt-24 border-b opx-border opx-canvas"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              5-Trade 30-Second Walkthroughs
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
              See Operix Working in Your Trade
            </h2>
            <p className="mt-3 text-base leading-relaxed opx-body">
              Tap any trade card below to open its 30-second YouTube Short
              directly. Lightweight click-to-open cards keep this page
              sub-second with zero third-party embed tracking.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WALKTHROUGHS.map((item, idx) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 flex-col justify-between rounded-2xl border opx-border opx-surface p-5 transition-colors hover:border-[#9E7827]"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="opx-gold-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                      0{idx + 1} • {item.duration}
                    </span>
                    <span className="opx-gold-surface inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105 group-hover:brightness-110">
                      <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-bold tracking-wide text-[#9E7827] uppercase dark:text-[#C8A24A]">
                    {item.trade}
                  </p>
                  <h3 className="mt-1 text-base font-extrabold opx-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed opx-body">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#9E7827] dark:text-[#C8A24A]">
                  <span>Watch on YouTube Shorts</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Savings & ROI Consolidation */}
      <section
        id="savings"
        className="scroll-mt-24 border-b opx-border opx-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="min-w-0 max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                Savings &amp; ROI Consolidation
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
                Replace 4–6 Monthly Apps &amp; Recapture Admin Hours
              </h2>
              <p className="mt-3 text-base leading-relaxed opx-body">
                Consolidate CRM, quoting and invoicing, receipt capture,
                mileage logbooks, route planning, and AI estimating into one
                predictable subscription.
              </p>
            </div>
            <CurrencySelectorBar />
          </div>

          <div className="mt-10 min-w-0">
            <SavingsComparisonPanel />
          </div>
        </div>
      </section>

      {/* Legal, Tax & Compliance Block */}
      <section
        id="legal-tax"
        className="scroll-mt-24 border-b opx-border opx-canvas"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              Legal, Tax &amp; Compliance Architecture
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
              Built for Data Sovereignty, Zero-Spam Ethics &amp; Audit-Ready
              Recordkeeping
            </h2>
            <p className="mt-3 text-base leading-relaxed opx-body">
              Operated by {SITE.legalEntity} ({SITE.location}) with transparent
              regulatory governance across South Africa and international
              markets.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border opx-border opx-surface p-6">
              <div className="opx-gold-surface inline-flex h-11 w-11 items-center justify-center rounded-xl">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold opx-heading">
                Data Sovereignty &amp; Privacy
              </h3>
              <p className="mt-2 text-sm leading-relaxed opx-body">
                Aligned with South Africa&apos;s{" "}
                <strong className="opx-heading">POPIA</strong> and the{" "}
                <strong className="opx-heading">GDPR</strong>. Zero data trading
                or customer-list brokering. Camera workflows (Snap Receipt, AI
                Site Scanner, and 60-Style Lookbook &amp; Try-On) use transient
                on-device/session processing rather than permanent biometric
                profiling.
              </p>
            </div>

            <div className="rounded-2xl border opx-border opx-surface p-6">
              <div className="opx-gold-surface inline-flex h-11 w-11 items-center justify-center rounded-xl">
                <Ban className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold opx-heading">
                Zero-Spam Policy
              </h3>
              <p className="mt-2 text-sm leading-relaxed opx-body">
                Strict anti-scraping and anti-bulk cold messaging enforcement.
                Operix supports{" "}
                <strong className="opx-heading">
                  permissioned transactional WhatsApp &amp; client alerts only
                </strong>{" "}
                — quotes, job confirmations, invoices, and appointment updates
                to clients who engaged your business.
              </p>
            </div>

            <div className="rounded-2xl border opx-border opx-surface p-6">
              <div className="opx-gold-surface inline-flex h-11 w-11 items-center justify-center rounded-xl">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-extrabold opx-heading">
                Recordkeeping &amp; Safety Disclaimer
              </h3>
              <p className="mt-2 text-sm leading-relaxed opx-body">
                Reference schedules align to{" "}
                <strong className="opx-heading">
                  SARS 2026/27 (Gazette No. 54228)
                </strong>
                , HMRC, ATO, IRS, and CRA formats.{" "}
                <strong className="opx-heading">
                  Statutory disclaimer:
                </strong>{" "}
                final tax returns must always be verified by a registered tax
                practitioner or accountant. Field teams remain strictly
                responsible for{" "}
                <strong className="opx-heading">
                  Lockout/Tagout (LOTO)
                </strong>{" "}
                procedures and{" "}
                <strong className="opx-heading">
                  licensed Certificates of Compliance (CoC)
                </strong>
                .
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border opx-border opx-surface p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <FileCheck2
                  className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold opx-heading">
                  Read Our Full Governance Documentation (Effective{" "}
                  {SITE.effectiveDate}):
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {LEGAL_ROUTES.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className="inline-flex min-h-[44px] items-center rounded-xl border opx-border opx-canvas px-3.5 text-xs font-bold opx-heading transition-colors hover:border-[#9E7827]"
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Checkout */}
      <section
        id="pricing"
        className="scroll-mt-24 border-b opx-border opx-surface"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              Transparent Pricing &amp; Verified Whop Checkout
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
              Start Your 14-Day Free Trial Today
            </h2>
            <p className="mt-3 text-base leading-relaxed opx-body">
              Test every workflow in your real business for 14 days. Instant
              workspace activation via{" "}
              <a
                href={SITE.appUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
              >
                operix.shongololodigital.com
              </a>
              .
            </p>
            <div className="mt-6 flex justify-center">
              <CurrencySelectorBar />
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-8 ${
                  plan.featured
                    ? "opx-gold-accent-card border-2 opx-canvas shadow-lg"
                    : "opx-border opx-canvas"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                      {plan.featured ? (
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {plan.id === "solo"
                          ? "Solo Operator"
                          : "Business & Workshop OS"}
                      </span>
                    </span>
                    {plan.badge ? (
                      <span className="opx-gold-badge rounded-full px-3 py-0.5 text-xs font-bold">
                        Most Capable
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold opx-heading sm:text-2xl">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-sm opx-body">{plan.subtitle}</p>

                  <div className="mt-5 border-y opx-border py-4">
                    <PlanPriceDisplay planId={plan.id} />
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed opx-body"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <a
                    href={plan.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opx-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 text-base"
                  >
                    <span>Start 14-Day Free Trial</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>
                  <p className="mt-3 break-words text-center text-xs font-medium leading-relaxed opx-body">
                    {SITE.trustMicrocopy}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact & Enterprise Custom Setup / Demo Section */}
          <div
            id="contact"
            className="mx-auto mt-8 flex max-w-5xl scroll-mt-24 flex-col items-start justify-between gap-5 rounded-2xl border opx-border opx-canvas p-5 sm:p-7 lg:flex-row lg:items-center"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
                Contact &amp; Enterprise Onboarding
              </p>
              <h3 className="mt-1 text-base font-extrabold opx-heading sm:text-lg">
                Need Custom Setup, Multi-Crew Onboarding, or a Guided Demo?
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed opx-body">
                Request a tailored Operix walkthrough for your workshop, team,
                or multi-branch operation — or message Shongololo Digital
                directly on WhatsApp for quick pre-sales guidance.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <a
                href={SITE.leadFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="opx-btn-gold-outline inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 text-sm sm:w-auto"
              >
                <span>Request Custom Setup / Demo</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="opx-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 text-sm sm:w-auto"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                  aria-hidden="true"
                />
                <span>WhatsApp Pre-Sales Help</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-24 opx-canvas">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
              Clear Answers Before You Start
            </h2>
            <p className="mt-3 text-base opx-body">
              Everything you need to know about 14-day trials, billing, privacy,
              mobile fieldwork, and global currency support.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="border-t opx-border opx-surface">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="opx-gold-accent-card overflow-hidden rounded-2xl border opx-canvas p-5 text-center sm:p-10">
            <div className="opx-gold-badge inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Available Now on Android &amp; Web • 14-Day Free Trial</span>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight opx-heading sm:text-3xl">
              Run Quotes, CRM, Receipts &amp; Mileage From One Biz OS
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed opx-body sm:text-base">
              Start your 14-day free trial on Web or Android today with instant
              workspace activation via Whop — zero lock-in contracts.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-start">
              <Link
                href="#pricing"
                className="opx-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 text-base sm:w-auto"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </Link>
              <GooglePlayBadge align="center" fullWidthMobile />
            </div>

            <p className="mt-5 break-words text-xs font-medium opx-body sm:text-sm">
              {SITE.trustMicrocopy}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
