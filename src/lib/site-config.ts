export type CurrencyCode =
  | "ZAR"
  | "USD"
  | "GBP"
  | "EUR"
  | "AUD"
  | "CAD"
  | "NZD";

export type ThemeMode = "light" | "dark";

export interface CurrencyRegion {
  code: CurrencyCode;
  symbol: string;
  rateFromZar: number;
  region: string;
  label: string;
}

export const CURRENCY_REGIONS: readonly CurrencyRegion[] = [
  {
    code: "ZAR",
    symbol: "R",
    rateFromZar: 1,
    region: "South Africa",
    label: "ZAR (R)",
  },
  {
    code: "USD",
    symbol: "$",
    rateFromZar: 0.055,
    region: "United States",
    label: "USD ($)",
  },
  {
    code: "GBP",
    symbol: "£",
    rateFromZar: 0.043,
    region: "United Kingdom",
    label: "GBP (£)",
  },
  {
    code: "EUR",
    symbol: "€",
    rateFromZar: 0.051,
    region: "Europe",
    label: "EUR (€)",
  },
  {
    code: "AUD",
    symbol: "A$",
    rateFromZar: 0.085,
    region: "Australia",
    label: "AUD (A$)",
  },
  {
    code: "CAD",
    symbol: "C$",
    rateFromZar: 0.076,
    region: "Canada",
    label: "CAD (C$)",
  },
  {
    code: "NZD",
    symbol: "NZ$",
    rateFromZar: 0.092,
    region: "New Zealand",
    label: "NZD (NZ$)",
  },
] as const;

export function isValidCurrencyCode(
  value: string | null | undefined
): value is CurrencyCode {
  if (!value) return false;
  return CURRENCY_REGIONS.some((region) => region.code === value);
}

export function getCurrencyRegion(code: CurrencyCode): CurrencyRegion {
  return (
    CURRENCY_REGIONS.find((region) => region.code === code) ??
    CURRENCY_REGIONS[0]
  );
}

export function formatConvertedAmount(
  zarAmount: number,
  code: CurrencyCode,
  options?: {
    decimals?: number;
    approximatePrefix?: boolean;
  }
): string {
  const region = getCurrencyRegion(code);
  const converted = zarAmount * region.rateFromZar;
  const decimals = options?.decimals ?? 0;
  const prefix = options?.approximatePrefix && code !== "ZAR" ? "~" : "";

  const formattedNumber =
    decimals > 0
      ? converted.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(converted).toLocaleString("en-US");

  return `${prefix}${region.symbol}${formattedNumber}`;
}

export function formatPlanMonthlyPrice(
  zarAmount: number,
  code: CurrencyCode
): string {
  const amount = formatConvertedAmount(zarAmount, code, {
    decimals: 0,
    approximatePrefix: true,
  });
  return `${amount}/mo`;
}

export const STORAGE_KEYS = {
  theme: "opx-theme",
  currency: "opx-currency",
} as const;

export const SITE = {
  canonicalUrl: "https://start-operix.shongololodigital.com",
  appUrl: "https://operix.shongololodigital.com",
  agencyUrl: "https://shongololodigital.com",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.shongololodigital.operix&pcampaignid=web_share",
  leadFormUrl:
    "https://operix.shongololodigital.com/?lead_form=1&tenant=shongololo-digital&company=Shongololo%20Digital&prefix=SHD",
  productName: "Operix: Quotes, CRM & Biz OS",
  legalEntity: "Nuera Wealth Code (Pty) Ltd t/a Shongololo Digital",
  location: "Pretoria, Gauteng, South Africa",
  email: "support@shongololodigital.com",
  phoneDisplay: "+27 63 508 2076",
  whatsappUrl: "https://wa.me/27635082076",
  effectiveDate: "December 31, 2026",
  trustMicrocopy:
    "14-day free trial • Cancel anytime in Whop • Instant access at operix.shongololodigital.com",
} as const;

export interface PlanDefinition {
  id: "solo" | "business";
  name: string;
  subtitle: string;
  badge?: string;
  priceZar: number;
  trialLabel: string;
  checkoutUrl: string;
  audience: string;
  highlights: string[];
  featured: boolean;
}

export const PLANS: readonly PlanDefinition[] = [
  {
    id: "solo",
    name: "Operix: Quotes, CRM & Biz OS Solo",
    subtitle:
      "Built for solo tradespeople, technicians, and independent operators",
    priceZar: 149,
    trialLabel: "14-day free trial",
    checkoutUrl: "https://whop.com/checkout/plan_RsroB6pXEWZSD",
    audience: "Single-operator command center",
    highlights: [
      "Leads, CRM & Lead Radar with 1-tap permissioned WhatsApp follow-ups",
      "Branded 30-day quotes, estimates, proforma & VAT/Non-VAT invoices",
      "Snap Receipt & SARS 2026/27 + global isolated Business/Personal tax engine",
      "Fleet mileage logbook, multi-stop route planner & quick voice notes",
      "Google Public Page with Anti-Spam Readiness Gate & QR review booster",
    ],
    featured: false,
  },
  {
    id: "business",
    name: "Operix: Quotes, CRM & Biz OS",
    subtitle: "Business & Workshop OS for growing crews, workshops, and salons",
    badge: "Full Workshop & Team OS",
    priceZar: 399,
    trialLabel: "14-day free trial",
    checkoutUrl: "https://whop.com/checkout/plan_NJSgS75NX8KbF",
    audience: "Multi-user teams, workshops & multi-service operations",
    highlights: [
      "Everything in Solo (all 7 core operator modules included)",
      "AI Site Scanner & 5-Layer Materials List (BOM) with regional pricing",
      "Job cards, workshop production lists, unbilled time & multi-user dispatch",
      "Visual Style Matcher & 60-Style Lookbook for salons & visual trades",
      "Full document vault, bank reconciliation & team operational reporting",
    ],
    featured: true,
  },
] as const;

export type ModulePlanTier = "Solo & Business" | "Business & Workshop OS";

export type ModuleIconName =
  | "radar"
  | "file-text"
  | "landmark"
  | "receipt"
  | "globe"
  | "route"
  | "scan"
  | "palette"
  | "clipboard"
  | "mic";

export interface OperixModuleItem {
  id: string;
  number: string;
  title: string;
  planBadge: ModulePlanTier;
  description: string;
  icon: ModuleIconName;
  bullets: readonly string[];
}

export const OPERIX_MODULES: readonly OperixModuleItem[] = [
  {
    id: "leads-crm",
    number: "01",
    title: "Leads, CRM & Lead Radar",
    planBadge: "Solo & Business",
    description:
      "Capture inbound inquiries, track hot/warm/cold stages, follow up in 1 tap on WhatsApp, and discover local B2B/trade leads nearby.",
    icon: "radar",
    bullets: [
      "Centralized Hot, Warm & Cold lead pipeline with instant inquiry status filters",
      "1-tap permissioned WhatsApp follow-up templates tied to client job history",
      "Local B2B & trade Lead Radar surfacing nearby commercial prospects by radius",
      "Auto-linked client profiles so quotes, jobs, and invoices never require re-typing",
    ],
  },
  {
    id: "quotes-estimates",
    number: "02",
    title: "Quotes, Estimates & Proforma",
    planBadge: "Solo & Business",
    description:
      "Build itemized, branded 30-day quotations, estimates, and proforma invoices with live margin checks and 1-tap PDF sharing.",
    icon: "file-text",
    bullets: [
      "4-layer margin protection separating Materials, Labor, Overhead, and locked profit",
      "Branded 30-day quotation, estimate, and proforma templates with custom prefixes",
      "Missing-cost checker that flags underpriced line items before you send",
      "1-tap PDF export and direct WhatsApp sharing with instant invoice conversion",
    ],
  },
  {
    id: "invoices-reconciliation",
    number: "03",
    title: "Invoices & Bank Reconciliation",
    planBadge: "Solo & Business",
    description:
      "Convert accepted quotes into VAT or Non-VAT compliant invoices, track deposits & unpaid balances, and reconcile bank statements.",
    icon: "landmark",
    bullets: [
      "One-click conversion from approved quotes into numbered VAT or Non-VAT invoices",
      "Deposit tracking, partial-payment status badges, and overdue balance alerts",
      "Local bank statement import with wrong-account protection across ledgers",
      "Live cleared-revenue pulse so you know exactly what has landed in the bank",
    ],
  },
  {
    id: "snap-receipt-tax",
    number: "04",
    title: "Snap Receipt & 2026/27 Tax Engine",
    planBadge: "Solo & Business",
    description:
      "Snap slips or upload PDFs/WhatsApp receipts into isolated Business & Personal tax ledgers aligned to SARS 2026/27 & global tax schedules.",
    icon: "receipt",
    bullets: [
      "Instant camera slip capture plus PDF and WhatsApp receipt upload support",
      "Strict Business vs. Personal split isolation with 7-group expense taxonomy",
      "Automated VAT/Tax extraction aligned to SARS 2026/27, HMRC, ATO, IRS & CRA",
      "Export clean monthly CSV and accountant-ready Tax Pack PDF bundles",
    ],
  },
  {
    id: "google-discovery",
    number: "05",
    title: "Google & Public Page Discovery",
    planBadge: "Solo & Business",
    description:
      "Publish an SEO-ready business profile with an Anti-Spam Readiness Gate, QR code, and policy-safe Google Review booster.",
    icon: "globe",
    bullets: [
      "Mobile-ready public trade profile linked straight to your Operix lead inbox",
      "100% Anti-Spam Readiness Gate checking NAP, services, and policy compliance",
      "Printable & shareable QR code for bakkies, job cards, and counter displays",
      "Policy-safe post-job Google Review request links for happy clients",
    ],
  },
  {
    id: "fleet-mileage",
    number: "06",
    title: "Fleet Mileage & Multi-Stop Route Planner",
    planBadge: "Solo & Business",
    description:
      "Log SARS-compliant business trips and optimize multi-stop site visits to cut fuel waste.",
    icon: "route",
    bullets: [
      "Structured opening/closing odometer and business-trip mileage logbook",
      "SARS 2026/27 (Gazette No. 54228) and international mileage reference exports",
      "Multi-stop site route ordering to group nearby callouts and save fuel",
      "Per-vehicle trip tagging linked directly to client jobs and tax packs",
    ],
  },
  {
    id: "ai-site-scanner",
    number: "07",
    title: "AI Site Scanner & 5-Layer Materials List (BOM)",
    planBadge: "Business & Workshop OS",
    description:
      "Snap a site fault or custom build photo to generate technical diagnostics, regional supplier pricing, and a 5-layer Bill of Materials.",
    icon: "scan",
    bullets: [
      "Snap site or workshop photos to generate structured trade diagnostic notes",
      "Auto-assembled 5-layer Bill of Materials ready to push straight into a quote",
      "30km regional supplier pricing reference checks for faster estimating",
      "Built-in LOTO & licensed CoC safety reminders for electrical and technical teams",
    ],
  },
  {
    id: "visual-style-matcher",
    number: "08",
    title: "Visual Style Matcher & 60-Style Lookbook",
    planBadge: "Business & Workshop OS",
    description:
      "Privacy-safe on-device lookbook and virtual try-on for salons, grooming, and client consultations.",
    icon: "palette",
    bullets: [
      "60-Style visual lookbook built for salons, barbers, and aesthetic consultations",
      "Transient privacy-safe on-device preview with zero permanent biometric storage",
      "Side-by-side client preference comparison before confirming treatment quotes",
      "Links chosen styles directly to client profiles for effortless repeat visits",
    ],
  },
  {
    id: "job-cards-dispatch",
    number: "09",
    title: "Job Cards, Production Lists & Team Dispatch",
    planBadge: "Business & Workshop OS",
    description:
      "Assign jobs, track workshop production stages, log unbilled time, and coordinate multi-user crews.",
    icon: "clipboard",
    bullets: [
      "Digital job cards with assigned crew members, checklists, and site photos",
      "Workshop production stage boards from materials ordered to final sign-off",
      "Unbilled time tracker that converts logged hours straight into client invoices",
      "Role-based multi-user team dispatch across field bakkies and workshop bays",
    ],
  },
  {
    id: "voice-notes-vault",
    number: "10",
    title: "Quick Voice Notes & Document Vault",
    planBadge: "Solo & Business",
    description:
      "Dictate site notes on the move and keep archived quotes, invoices, and tax packs organized in one place.",
    icon: "mic",
    bullets: [
      "Hands-free voice note dictation right after site inspections or client calls",
      "Searchable archive vault for historical quotes, signed jobs, and invoices",
      "Organized monthly & annual tax packs kept ready for accountant handoff",
      "Fast mobile & desktop sync so field notes appear in the office immediately",
    ],
  },
] as const;

export interface WalkthroughItem {
  id: string;
  trade: string;
  title: string;
  summary: string;
  duration: string;
  url: string;
}

export const WALKTHROUGHS: readonly WalkthroughItem[] = [
  {
    id: "solar",
    trade: "Solar Installers",
    title: "Solar Site Scans, BOM & Fast Quotes",
    summary:
      "See how solar installers capture site photos, build a 5-layer materials list, and issue structured quotes in minutes.",
    duration: "30s Short",
    url: "https://youtube.com/shorts/JRQEgNfrzKI",
  },
  {
    id: "builders",
    trade: "Builders & Contractors",
    title: "Contractor Job Costing & Milestones",
    summary:
      "Walk through site estimates, receipt tracking, and clean client job records built for active construction teams.",
    duration: "30s Short",
    url: "https://youtube.com/shorts/9zEo9za07uM",
  },
  {
    id: "handymen",
    trade: "Handymen & Gate Motor Repairs",
    title: "On-Site Callouts, Receipts & Mileage",
    summary:
      "Log callouts, snap parts receipts at the counter, and track business mileage from one mobile workspace.",
    duration: "30s Short",
    url: "https://youtube.com/shorts/cxrz5hxpLlg",
  },
  {
    id: "plumbers",
    trade: "Plumbers",
    title: "Emergency Dispatch, Quotes & Invoices",
    summary:
      "Turn urgent plumbing callouts into approved quotes, neat invoices, and repeat customer records without evening paperwork.",
    duration: "30s Short",
    url: "https://youtube.com/shorts/Abmcrk0Sr70",
  },
  {
    id: "electricians",
    trade: "Electricians",
    title: "Electrical Quotes, Materials & CoC Prep",
    summary:
      "Organize electrical callouts, materials lists, and client documentation while keeping safety and licensed CoC checks front of mind.",
    duration: "30s Short",
    url: "https://youtube.com/shorts/zkRd55RGUg4",
  },
] as const;

export interface ReplacedToolItem {
  category: string;
  typicalStack: string;
  estMonthlyZar: number;
  operixModule: string;
}

export const REPLACED_TOOLS: readonly ReplacedToolItem[] = [
  {
    category: "Quoting & Invoicing App",
    typicalStack: "Standalone billing SaaS",
    estMonthlyZar: 320,
    operixModule: "Quotes & Invoices Engine",
  },
  {
    category: "Field CRM & Job Tracker",
    typicalStack: "Per-seat CRM subscription",
    estMonthlyZar: 450,
    operixModule: "Unified Client & Dispatch CRM",
  },
  {
    category: "Receipt & Expense Scanner",
    typicalStack: "OCR receipt capture tool",
    estMonthlyZar: 220,
    operixModule: "Snap Receipt Vault",
  },
  {
    category: "Mileage & Tax Logbook",
    typicalStack: "GPS/logbook app subscription",
    estMonthlyZar: 180,
    operixModule: "SARS 2026/27 & Global Mileage Logbook",
  },
  {
    category: "Route Planner & AI Estimator",
    typicalStack: "Separate routing + AI add-ons",
    estMonthlyZar: 480,
    operixModule: "Route Planner + AI Site Scanner",
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "trial-billing",
    question: "How does the 14-day free trial billing work?",
    answer:
      "When you select Solo or Business & Workshop OS, checkout is handled securely through Whop with a full 14-day free trial. You receive immediate access at operix.shongololodigital.com, and you are not billed the recurring monthly plan fee if you cancel inside Whop before the 14-day trial window ends.",
  },
  {
    id: "cancel-refunds",
    question: "Can I cancel anytime, and how do refunds work?",
    answer:
      "Yes. You can cancel your subscription anytime directly in your Whop billing portal without phoning a call center. Cancelling stops future renewals while keeping access active through the end of your current paid or trial period. For full details on billing questions and duplicate-charge remedies, review our Refunds & Cancellation Policy.",
  },
  {
    id: "privacy-data",
    question: "How is my business and client data protected?",
    answer:
      "Operix is designed around POPIA (South Africa) and GDPR principles. We do not sell, broker, or trade your customer lists, quotes, or financial logs. Camera-based features such as Snap Receipt, AI Site Scanner, and 60-Style Lookbook & Try-On use transient processing, and this sales site loads zero third-party ad pixels or tracking scripts.",
  },
  {
    id: "mobile-offline",
    question: "Does Operix work on mobile phones when I am out on site?",
    answer:
      "Yes. Operix is built mobile-first for Web, Android, and iOS browsers so technicians, contractors, and salon operators can draft quotes, log receipts, and update job notes from the bakkie, workshop, or client site. Live cloud syncing and AI features require an active internet connection when submitting or scanning.",
  },
  {
    id: "switch-plans",
    question:
      "Can I start on Solo and upgrade to Business & Workshop OS later?",
    answer:
      "Absolutely. Solo operators can start at R149/mo (~$8/mo) for quoting, CRM, invoices, Snap Receipt, mileage logbook, and Google Public Page, then step up to Business & Workshop OS (R399/mo · ~$22/mo) whenever they add crew dispatch, workshop BOM workflows, AI Site Scanner, Lookbook Try-On, or route planning.",
  },
  {
    id: "global-currencies",
    question:
      "I operate outside South Africa — does Operix support global currencies and international tax prep?",
    answer:
      "Yes. You can preview pricing across 7 regions (ZAR, USD, GBP, EUR, AUD, CAD, and NZD) right on this site, and checkout settles seamlessly via Whop with international cards. Inside Operix, recordkeeping and mileage reference templates are structured for SARS 2026/27 (Gazette No. 54228) as well as international reference frameworks (HMRC, ATO, IRS, and CRA) — always verify final submissions with a registered tax practitioner or accountant.",
  },
] as const;

export const NAV_LINKS = [
  { label: "What You Get", href: "/#what-you-get" },
  { label: "Savings", href: "/#savings" },
  { label: "Legal & Tax", href: "/#legal-tax" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const LEGAL_ROUTES = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refunds" },
  { label: "Tax & Engineering Disclaimer", href: "/disclaimer" },
  { label: "Cookie & AUP Policy", href: "/cookies" },
] as const;
