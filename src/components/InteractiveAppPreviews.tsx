"use client";

import React, { useState } from "react";
import {
  Camera,
  Check,
  Download,
  FileText,
  Lock,
  MapPin,
  MessageCircle,
  Radar,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  formatConvertedAmount,
  getCurrencyRegion,
} from "@/lib/site-config";
import { usePreferences } from "@/components/PreferencesProvider";

function OperixAppShell({
  moduleTag,
  subtitle,
  children,
}: {
  moduleTag: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { currency } = usePreferences();
  const region = getCurrencyRegion(currency);

  return (
    <div className="opx-preview-shell flex h-full min-w-0 flex-col overflow-hidden rounded-2xl">
      {/* Authentic Operix Top App Bar */}
      <div className="flex items-center justify-between gap-2 border-b opx-border bg-[#FAF6EE] px-3.5 py-2.5 dark:bg-[#0B0F19]">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="opx-gold-pill inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px]"
            aria-hidden="true"
          >
            O
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-extrabold tracking-tight opx-heading">
              Operix: Quotes, CRM &amp; Biz OS
            </p>
            <p className="truncate text-[10px] font-semibold text-[#9E7827] dark:text-[#C8A24A]">
              {moduleTag}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-[#9E7827] bg-[#FFFDF9] px-2 py-0.5 font-mono text-[10px] font-bold text-[#9E7827] dark:border-[#C8A24A]/70 dark:bg-[#0F172A] dark:text-[#C8A24A]">
          {region.code}
        </span>
      </div>

      {/* App Viewport Body */}
      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-4">{children}</div>

      {/* Subtle Footer Caption */}
      <div className="border-t opx-border bg-[#FAF6EE]/80 px-3.5 py-2.5 text-[11px] font-medium opx-body dark:bg-[#0B0F19]/80">
        {subtitle}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* PREVIEW 1: 4-Layer Quote Margin Engine (Interactive Trade Toggle)          */
/* -------------------------------------------------------------------------- */

type TradeKey = "electrician" | "plumber" | "solar";

interface TradeQuotePreset {
  key: TradeKey;
  label: string;
  quoteNo: string;
  jobTitle: string;
  materialsZar: number;
  laborZar: number;
  overheadZar: number;
  marginPercent: number;
  marginZar: number;
  totalZar: number;
}

const TRADE_PRESETS: readonly TradeQuotePreset[] = [
  {
    key: "electrician",
    label: "Electrician",
    quoteNo: "#QTE-2026-142",
    jobTitle: "3-Phase DB Board Upgrade & CoC Prep",
    materialsZar: 6400,
    laborZar: 2800,
    overheadZar: 940,
    marginPercent: 35,
    marginZar: 5460,
    totalZar: 15600,
  },
  {
    key: "plumber",
    label: "Plumber",
    quoteNo: "#QTE-2026-148",
    jobTitle: "200L Solar Geyser & Copper Repipe",
    materialsZar: 9850,
    laborZar: 3400,
    overheadZar: 1030,
    marginPercent: 32,
    marginZar: 6720,
    totalZar: 21000,
  },
  {
    key: "solar",
    label: "Solar Installer",
    quoteNo: "#QTE-2026-153",
    jobTitle: "8kW Hybrid Inverter & 10kWh LiFePO4",
    materialsZar: 48500,
    laborZar: 12600,
    overheadZar: 3700,
    marginPercent: 28,
    marginZar: 25200,
    totalZar: 90000,
  },
] as const;

function QuoteMarginEnginePreview() {
  const { currency } = usePreferences();
  const [activeTrade, setActiveTrade] = useState<TradeKey>("electrician");

  const preset =
    TRADE_PRESETS.find((t) => t.key === activeTrade) ?? TRADE_PRESETS[0];

  const fmt = (zar: number) =>
    formatConvertedAmount(zar, currency, { decimals: 2 });

  const matPct = Math.round((preset.materialsZar / preset.totalZar) * 100);
  const labPct = Math.round((preset.laborZar / preset.totalZar) * 100);
  const ovhPct = Math.round((preset.overheadZar / preset.totalZar) * 100);
  const marPct = 100 - matPct - labPct - ovhPct;

  return (
    <OperixAppShell
      moduleTag="4-Layer Quote Margin Engine"
      subtitle="Interactive trade toggle — Materials, Labor, Overhead & Locked Margin live in your selected currency."
    >
      {/* Interactive Trade Toggle */}
      <div
        role="tablist"
        aria-label="Select trade quote scenario"
        className="grid grid-cols-3 gap-1 rounded-xl border opx-border bg-[#FAF6EE] p-1 dark:bg-[#0F172A]"
      >
        {TRADE_PRESETS.map((trade) => {
          const isSelected = trade.key === activeTrade;
          return (
            <button
              key={trade.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTrade(trade.key)}
              className={`min-h-[36px] cursor-pointer truncate rounded-lg px-2 py-1.5 text-[11px] font-bold transition-all ${
                isSelected
                  ? "opx-gold-pill"
                  : "text-[#334155] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
              }`}
            >
              {trade.label}
            </button>
          );
        })}
      </div>

      {/* Quote Identity Card */}
      <div className="opx-preview-card opx-fade-in rounded-xl p-3" key={preset.key}>
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="rounded-md border border-[#9E7827]/45 bg-[#FFFDF9] px-2 py-0.5 font-mono text-[10px] font-bold text-[#9E7827] dark:border-[#C8A24A]/45 dark:bg-[#07090E] dark:text-[#C8A24A]">
            {preset.quoteNo} • 30-DAY
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/15 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{preset.marginPercent}% Locked</span>
          </span>
        </div>

        <p className="mt-2 text-sm font-extrabold leading-snug opx-heading">
          {preset.jobTitle}
        </p>

        {/* 4-Layer Breakdown */}
        <div className="mt-3 space-y-2 border-t opx-border pt-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 opx-body">
              <span className="h-2 w-2 rounded-full bg-[#334155] dark:bg-[#94A3B8]" />
              <span>1. Materials &amp; BOM</span>
            </span>
            <span className="font-mono font-bold tabular-nums opx-heading">
              {fmt(preset.materialsZar)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 opx-body">
              <span className="h-2 w-2 rounded-full bg-[#64748B] dark:bg-[#64748B]" />
              <span>2. Field Labor</span>
            </span>
            <span className="font-mono font-bold tabular-nums opx-heading">
              {fmt(preset.laborZar)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 opx-body">
              <span className="h-2 w-2 rounded-full bg-[#9E7827]" />
              <span>3. Overhead &amp; Callout</span>
            </span>
            <span className="font-mono font-bold tabular-nums opx-heading">
              {fmt(preset.overheadZar)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#9E7827]/45 bg-[#C8A24A]/15 px-2.5 py-1.5 dark:border-[#C8A24A]/45 dark:bg-[#C8A24A]/12">
            <span className="flex items-center gap-1.5 font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              <span className="h-2 w-2 rounded-full bg-[#C8A24A]" />
              <span>4. Protected Margin ({preset.marginPercent}%)</span>
            </span>
            <span className="font-mono font-extrabold tabular-nums text-[#9E7827] dark:text-[#C8A24A]">
              +{fmt(preset.marginZar)}
            </span>
          </div>
        </div>

        {/* Visual 4-Layer Bar */}
        <div
          className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-[#E2D9C5] dark:bg-[#1E293B]"
          aria-hidden="true"
        >
          <div style={{ width: `${matPct}%` }} className="bg-[#334155] dark:bg-[#64748B]" />
          <div style={{ width: `${labPct}%` }} className="bg-[#64748B] dark:bg-[#475569]" />
          <div style={{ width: `${ovhPct}%` }} className="bg-[#9E7827]" />
          <div style={{ width: `${marPct}%` }} className="bg-[#C8A24A]" />
        </div>
      </div>

      {/* Quoted Total Card */}
      <div className="mt-auto rounded-xl border border-[#9E7827]/60 bg-[#FAF6EE] p-3 dark:border-[#C8A24A]/50 dark:bg-[#0F172A]">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] font-bold tracking-wider uppercase opx-body">
            Quoted Total
          </span>
          <span className="font-mono text-xl font-extrabold tabular-nums opx-heading">
            {fmt(preset.totalZar)}
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t opx-border pt-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E7827] dark:text-[#C8A24A]">
            <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Branded PDF Ready</span>
          </span>
          <span className="opx-gold-pill inline-flex items-center rounded-lg px-2.5 py-1 text-[10px]">
            Convert to Invoice
          </span>
        </div>
      </div>
    </OperixAppShell>
  );
}

/* -------------------------------------------------------------------------- */
/* PREVIEW 2: Leads, CRM & Lead Radar                                         */
/* -------------------------------------------------------------------------- */

type LeadTemp = "all" | "hot" | "warm" | "cold";

interface LeadCardItem {
  id: string;
  name: string;
  job: string;
  stage: "hot" | "warm" | "cold";
  distance: string;
  estValueZar: number;
}

const LEAD_CARDS: readonly LeadCardItem[] = [
  {
    id: "lead-1",
    name: "Thabo Mokoena",
    job: "8kW Solar Backup Quote",
    stage: "hot",
    distance: "2.4 km · Centurion",
    estValueZar: 90000,
  },
  {
    id: "lead-2",
    name: "M. van der Merwe",
    job: "DB Board Upgrade & CoC",
    stage: "warm",
    distance: "5.1 km · Waterkloof",
    estValueZar: 15600,
  },
  {
    id: "lead-3",
    name: "Greenfield Guesthouse",
    job: "4x Solar Geyser Servicing",
    stage: "cold",
    distance: "8.7 km · Lynnwood",
    estValueZar: 21000,
  },
] as const;

const STAGE_STYLES: Record<
  LeadCardItem["stage"],
  { label: string; className: string }
> = {
  hot: {
    label: "HOT",
    className:
      "bg-rose-600/15 text-rose-800 border-rose-600/30 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-400/40",
  },
  warm: {
    label: "WARM",
    className:
      "bg-amber-500/20 text-amber-900 border-amber-600/35 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40",
  },
  cold: {
    label: "COLD",
    className:
      "bg-sky-600/15 text-sky-900 border-sky-600/30 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/40",
  },
};

function LeadsCrmRadarPreview() {
  const { currency } = usePreferences();
  const [filter, setFilter] = useState<LeadTemp>("all");
  const [pingedId, setPingedId] = useState<string | null>(null);

  const visibleLeads =
    filter === "all"
      ? LEAD_CARDS
      : LEAD_CARDS.filter((lead) => lead.stage === filter);

  const fmt = (zar: number) =>
    formatConvertedAmount(zar, currency, { decimals: 0 });

  return (
    <OperixAppShell
      moduleTag="Leads, CRM & Lead Radar"
      subtitle="Pipeline stages with Hot/Warm/Cold badges, 1-tap permissioned WhatsApp follow-up, and local Lead Radar."
    >
      {/* Interactive Stage Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Filter pipeline leads by temperature"
          className="inline-flex flex-wrap items-center gap-1"
        >
          {(["all", "hot", "warm", "cold"] as const).map((stage) => {
            const selected = filter === stage;
            return (
              <button
                key={stage}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(stage)}
                className={`min-h-[30px] cursor-pointer rounded-full px-2.5 text-[11px] font-bold capitalize transition-all ${
                  selected
                    ? "opx-gold-pill"
                    : "border opx-border bg-[#FAF6EE] text-[#334155] hover:border-[#9E7827] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
                }`}
              >
                {stage === "all" ? "All (3)" : stage}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] font-bold text-[#9E7827] dark:text-[#C8A24A]">
          11 Open Leads
        </span>
      </div>

      {/* Lead Cards */}
      <div className="space-y-2.5">
        {visibleLeads.map((lead) => {
          const badge = STAGE_STYLES[lead.stage];
          const isPinged = pingedId === lead.id;

          return (
            <div
              key={lead.id}
              className="opx-preview-card opx-fade-in rounded-xl p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold tracking-wide ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                    <span className="truncate text-xs font-extrabold opx-heading">
                      {lead.name}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs font-medium opx-body">
                    {lead.job}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-xs font-extrabold tabular-nums opx-heading">
                  {fmt(lead.estValueZar)}
                </span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t opx-border pt-2">
                <span className="inline-flex min-w-0 items-center gap-1 text-[10px] font-medium opx-body">
                  <MapPin
                    className="h-3 w-3 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                    aria-hidden="true"
                  />
                  <span className="truncate">{lead.distance}</span>
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setPingedId((prev) => (prev === lead.id ? null : lead.id))
                  }
                  className="inline-flex min-h-[28px] shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-[#065F46] px-2.5 py-1 text-[10px] font-bold text-white transition-colors hover:bg-[#047857]"
                >
                  {isPinged ? (
                    <>
                      <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>Follow-Up Ready</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle
                        className="h-3 w-3 shrink-0"
                        aria-hidden="true"
                      />
                      <span>1-Tap WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lead Radar Nearby Card */}
      <div className="mt-auto rounded-xl border border-[#9E7827]/60 bg-[#FAF6EE] p-3 dark:border-[#C8A24A]/50 dark:bg-[#0F172A]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="opx-gold-pill inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
              <Radar className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold opx-heading">
                Lead Radar · 3 Nearby Trade Leads
              </p>
              <p className="truncate text-[10px] opx-body">
                Centurion Retail Park (1.8 km) • Midstream HOA (3.9 km)
              </p>
            </div>
          </div>
        </div>
        <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#9E7827] dark:text-[#C8A24A]">
          <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>Zero-spam · Permissioned client outreach only</span>
        </p>
      </div>
    </OperixAppShell>
  );
}

/* -------------------------------------------------------------------------- */
/* PREVIEW 3: Snap Receipt & 2026/27 Tax Ledger                               */
/* -------------------------------------------------------------------------- */

type LedgerTab = "business" | "personal";

function SnapReceiptTaxPreview() {
  const { currency } = usePreferences();
  const [ledgerTab, setLedgerTab] = useState<LedgerTab>("business");

  const fmt = (zar: number) =>
    formatConvertedAmount(zar, currency, { decimals: 2 });

  // Sample Builders Warehouse mixed slip: R4,600 total
  // 85% Business = R3,910.00 (incl. 15% VAT = R510.00 extracted)
  // 15% Personal = R690.00 (strictly excluded from business tax deductions)
  const receiptTotalZar = 4600;
  const businessShareZar = 3910;
  const vatExtractedZar = 510;
  const personalShareZar = 690;

  // Monthly ledger totals
  const businessLedgerTotalZar = 18450;
  const businessVatTotalZar = 2406.52;
  const personalLedgerTotalZar = 3190;

  return (
    <OperixAppShell
      moduleTag="Snap Receipt & 2026/27 Tax Engine"
      subtitle="Isolated Business vs. Personal split, automated VAT/Tax extraction, and accountant-ready ledger totals."
    >
      {/* Authentic SARS / Global Tax Engine Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9E7827]/60 bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-[#9E7827] uppercase dark:border-[#C8A24A]/50 dark:bg-[#0F172A] dark:text-[#C8A24A]">
          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>2026/27 Tax Engine · {currency}</span>
        </span>
        <span className="text-[10px] font-semibold opx-body">
          SARS / Global
        </span>
      </div>

      {/* Business vs Personal Isolated Workspace Tabs */}
      <div
        role="tablist"
        aria-label="Toggle isolated tax workspace"
        className="grid grid-cols-2 gap-1 rounded-xl border opx-border bg-[#FAF6EE] p-1 dark:bg-[#0F172A]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={ledgerTab === "business"}
          onClick={() => setLedgerTab("business")}
          className={`min-h-[36px] cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-bold transition-all ${
            ledgerTab === "business"
              ? "opx-gold-pill"
              : "text-[#334155] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
          }`}
        >
          Business Tax (3)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={ledgerTab === "personal"}
          onClick={() => setLedgerTab("personal")}
          className={`min-h-[36px] cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-bold transition-all ${
            ledgerTab === "personal"
              ? "opx-gold-pill"
              : "text-[#334155] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F8FAFC]"
          }`}
        >
          Personal Tax (1)
        </button>
      </div>

      {/* Snapped Receipt Split Card */}
      <div className="opx-preview-card opx-fade-in rounded-xl p-3" key={ledgerTab}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#9E7827]/50 bg-[#FFFDF9] text-[#9E7827] dark:border-[#C8A24A]/50 dark:bg-[#07090E] dark:text-[#C8A24A]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold opx-heading">
                Builders Warehouse · #BW-8841
              </p>
              <p className="truncate text-[10px] opx-body">
                Snapped slip · Auto-split verified
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono text-xs font-extrabold tabular-nums opx-heading">
            {fmt(receiptTotalZar)}
          </span>
        </div>

        {/* Business vs Personal Split Visual */}
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-[#9E7827] dark:text-[#C8A24A]">
              85% Business · Deductible
            </span>
            <span className="opx-body">15% Personal · Isolated</span>
          </div>
          <div
            className="flex h-2 w-full overflow-hidden rounded-full bg-[#E2D9C5] dark:bg-[#1E293B]"
            aria-hidden="true"
          >
            <div className="w-[85%] bg-[#C8A24A]" />
            <div className="w-[15%] bg-[#64748B]" />
          </div>
        </div>

        {/* Extracted Values */}
        <div className="mt-3 space-y-1.5 border-t opx-border pt-2.5 text-xs">
          {ledgerTab === "business" ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="opx-body">Business Allocation (85%)</span>
                <span className="font-mono font-bold tabular-nums opx-heading">
                  {fmt(businessShareZar)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                  VAT / Tax Extracted (15%)
                </span>
                <span className="font-mono font-extrabold tabular-nums text-emerald-800 dark:text-emerald-300">
                  {fmt(vatExtractedZar)}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="opx-body">Personal Allocation (15%)</span>
                <span className="font-mono font-bold tabular-nums opx-heading">
                  {fmt(personalShareZar)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="opx-body">Business Deduction Claimed</span>
                <span className="font-mono font-bold tabular-nums text-[#9E7827] dark:text-[#C8A24A]">
                  {fmt(0)} (Ring-Fenced)
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Ledger Totals Box */}
      <div className="mt-auto rounded-xl border border-[#9E7827]/60 bg-[#FAF6EE] p-3 dark:border-[#C8A24A]/50 dark:bg-[#0F172A]">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-wide uppercase opx-body">
              {ledgerTab === "business"
                ? "Month Business Ledger"
                : "Personal Ledger"}
            </p>
            <p className="mt-0.5 truncate font-mono text-base font-extrabold tabular-nums opx-heading">
              {ledgerTab === "business"
                ? fmt(businessLedgerTotalZar)
                : fmt(personalLedgerTotalZar)}
            </p>
          </div>
          <div className="min-w-0 border-l opx-border pl-2.5">
            <p className="text-[10px] font-bold tracking-wide uppercase opx-body">
              {ledgerTab === "business" ? "Claimable VAT" : "Wrong-Account"}
            </p>
            <p className="mt-0.5 truncate font-mono text-base font-extrabold tabular-nums text-[#9E7827] dark:text-[#C8A24A]">
              {ledgerTab === "business" ? fmt(businessVatTotalZar) : "Blocked ✓"}
            </p>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t opx-border pt-2">
          <span className="inline-flex items-center gap-1 rounded-lg border opx-border bg-[#FFFDF9] px-2 py-1 text-[10px] font-bold opx-heading dark:bg-[#07090E]">
            <Receipt
              className="h-3 w-3 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>Tax Pack PDF</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg border opx-border bg-[#FFFDF9] px-2 py-1 text-[10px] font-bold opx-heading dark:bg-[#07090E]">
            <Download
              className="h-3 w-3 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>CSV Export</span>
          </span>
        </div>
      </div>
    </OperixAppShell>
  );
}

export function InteractiveAppPreviews() {
  return (
    <div className="mt-14">
      <div className="max-w-2xl">
        <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
          Interactive Operix Interface Previews
        </p>
        <h3 className="mt-1.5 text-xl font-extrabold tracking-tight opx-heading sm:text-2xl">
          Test Live Operix Screens — Built Identical to the Real App
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed opx-body">
          Switch trades, filter pipeline leads, and inspect Business vs.
          Personal tax splits below. Every figure updates live in your selected
          region currency.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <QuoteMarginEnginePreview />
        <LeadsCrmRadarPreview />
        <SnapReceiptTaxPreview />
      </div>
    </div>
  );
}
