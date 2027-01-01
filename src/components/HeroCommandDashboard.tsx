"use client";

import React from "react";
import {
  CheckCircle2,
  FileText,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Radar,
  Receipt,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  formatConvertedAmount,
  getCurrencyRegion,
} from "@/lib/site-config";
import { usePreferences } from "@/components/PreferencesProvider";

export function HeroCommandDashboard() {
  const { currency } = usePreferences();
  const region = getCurrencyRegion(currency);

  const monthlyRevenue = formatConvertedAmount(48500, currency, {
    decimals: 2,
  });
  const pendingQuotesTotal = formatConvertedAmount(19250, currency, {
    decimals: 2,
  });
  const vatExtracted = formatConvertedAmount(2406.52, currency, {
    decimals: 2,
  });

  return (
    <figure className="opx-preview-shell opx-preview-top-accent flex min-w-0 flex-col overflow-hidden rounded-2xl">
      {/* Authentic Operix Top App Bar (matches InteractiveAppPreviews.tsx) */}
      <div className="flex items-center justify-between gap-2 border-b opx-border bg-[#FAF6EE] px-4 py-3 dark:bg-[#0B0F19]">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="opx-gold-pill inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs"
            aria-hidden="true"
          >
            O
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-extrabold tracking-tight opx-heading sm:text-sm">
              Operix: Quotes, CRM &amp; Biz OS
            </p>
            <p className="truncate text-[11px] font-bold text-[#7A5A12] dark:text-[#C8A24A]">
              Command Dashboard · Workspace Pulse
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-[#9E7827] bg-[#FFFDF9] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7A5A12] dark:border-[#C8A24A]/70 dark:bg-[#0F172A] dark:text-[#C8A24A]">
          {region.code}
        </span>
      </div>

      {/* App Viewport Body */}
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        {/* Primary KPI: Monthly Protected Revenue / Margin */}
        <div className="opx-preview-card rounded-xl p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#7A5A12] uppercase dark:text-[#C8A24A]">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Monthly Protected Revenue</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-700/25 bg-emerald-600/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/20 dark:text-emerald-300">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>+28% Margin Locked</span>
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono text-2xl font-extrabold tracking-tight tabular-nums opx-heading sm:text-3xl">
              {monthlyRevenue}
            </p>
            <span className="text-[11px] font-semibold opx-body">
              Cleared &amp; invoiced · 0 unmapped leakage
            </span>
          </div>

          <div
            className="mt-3 flex h-1.5 w-full overflow-hidden rounded-full bg-[#E2D9C5] dark:bg-[#1E293B]"
            aria-hidden="true"
          >
            <div className="w-[72%] bg-[#334155] dark:bg-[#64748B]" />
            <div className="w-[28%] bg-[#C8A24A]" />
          </div>
        </div>

        {/* Mid 2-Column Operational Pulse */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Active Quotes Tile */}
          <div className="opx-preview-card flex min-w-0 flex-col justify-between rounded-xl p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#7A5A12] dark:text-[#C8A24A]">
                <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Active Quotes</span>
              </span>
              <span className="rounded-full border border-[#9E7827]/45 bg-[#FFFDF9] px-2 py-0.5 text-[10px] font-bold text-[#7A5A12] dark:border-[#C8A24A]/45 dark:bg-[#07090E] dark:text-[#C8A24A]">
                6 Pending
              </span>
            </div>

            <div className="mt-2.5">
              <p className="text-xs font-extrabold opx-heading">
                4-Layer Quotes · 6 Pending
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold tabular-nums opx-heading">
                {pendingQuotesTotal}
              </p>
            </div>

            <p className="mt-2 border-t opx-border pt-2 text-[11px] font-medium opx-body">
              30-day branded PDFs · Live margin guard
            </p>
          </div>

          {/* Lead Radar & CRM Pulse Tile */}
          <div className="opx-preview-card flex min-w-0 flex-col justify-between rounded-xl p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#7A5A12] dark:text-[#C8A24A]">
                <Radar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Lead Radar &amp; CRM</span>
              </span>
              <span className="rounded-full border border-rose-600/30 bg-rose-600/12 px-2 py-0.5 text-[10px] font-extrabold text-rose-800 dark:border-rose-400/40 dark:bg-rose-500/20 dark:text-rose-300">
                3 HOT
              </span>
            </div>

            <div className="mt-2.5">
              <p className="text-xs font-extrabold opx-heading">
                3 Hot Leads Nearby
              </p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-[#065F46] px-2.5 py-1 text-[11px] font-bold text-white">
                <MessageCircle
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>1-Tap WhatsApp Ready</span>
              </div>
            </div>

            <p className="mt-2 border-t opx-border pt-2 text-[11px] font-medium opx-body">
              Permissioned pipeline · Zero-spam policy
            </p>
          </div>
        </div>

        {/* 2026/27 Tax Ledger Status Strip */}
        <div className="opx-preview-card flex flex-wrap items-center justify-between gap-2.5 rounded-xl px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#9E7827]/50 bg-[#FFFDF9] text-[#7A5A12] dark:border-[#C8A24A]/50 dark:bg-[#07090E] dark:text-[#C8A24A]">
              <Receipt className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold opx-heading">
                2026/27 Tax Ledger · SARS &amp; Global
              </p>
              <p className="truncate text-[11px] font-medium opx-body">
                Receipts Logged · VAT Extracted
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-xs font-extrabold tabular-nums text-emerald-900 dark:text-emerald-300">
              {vatExtracted}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#9E7827]/40 bg-[#FFFDF9] px-2 py-0.5 text-[10px] font-bold text-[#7A5A12] dark:border-[#C8A24A]/45 dark:bg-[#07090E] dark:text-[#C8A24A]">
              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Isolated</span>
            </span>
          </div>
        </div>
      </div>

      {/* Slim Non-Interactive Bottom App Navigation Bar Preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none grid grid-cols-4 gap-1 border-t opx-border bg-[#FAF6EE] px-2.5 py-2 dark:bg-[#0B0F19]"
      >
        <div className="opx-gold-pill flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px]">
          <LayoutDashboard className="h-3.5 w-3.5 shrink-0" />
          <span className="leading-none">Dashboard</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8]">
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span className="leading-none">Quotes</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8]">
          <Radar className="h-3.5 w-3.5 shrink-0" />
          <span className="leading-none">CRM</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold text-[#475569] dark:text-[#94A3B8]">
          <Receipt className="h-3.5 w-3.5 shrink-0" />
          <span className="leading-none">Ledger</span>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t opx-border bg-[#FFFDF9] px-4 py-2.5 text-[11px] font-medium opx-body dark:bg-[#07090E]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck
            className="h-3.5 w-3.5 shrink-0 text-[#7A5A12] dark:text-[#C8A24A]"
            aria-hidden="true"
          />
          <span>Live workspace snapshot synced to {region.label}</span>
        </span>
        <span className="font-semibold text-[#7A5A12] dark:text-[#C8A24A]">
          operix.shongololodigital.com
        </span>
      </figcaption>
    </figure>
  );
}
