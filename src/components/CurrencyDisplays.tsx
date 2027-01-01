"use client";

import React from "react";
import { Clock, Layers, TrendingDown } from "lucide-react";
import { PLANS, REPLACED_TOOLS, type PlanDefinition } from "@/lib/site-config";
import { usePreferences } from "@/components/PreferencesProvider";

export function CurrencySelectorBar() {
  const { currency, setCurrency } = usePreferences();

  return (
    <div
      role="group"
      aria-label="Select display currency"
      className="inline-flex items-center rounded-xl border opx-border opx-surface p-1"
    >
      <button
        type="button"
        onClick={() => setCurrency("ZAR")}
        aria-pressed={currency === "ZAR"}
        className={`min-h-[44px] rounded-lg px-4 text-sm font-bold transition-all ${
          currency === "ZAR"
            ? "opx-gold-surface"
            : "border border-transparent opx-body hover:text-[color:var(--opx-heading)]"
        }`}
      >
        ZAR (R)
      </button>
      <button
        type="button"
        onClick={() => setCurrency("USD")}
        aria-pressed={currency === "USD"}
        className={`min-h-[44px] rounded-lg px-4 text-sm font-bold transition-all ${
          currency === "USD"
            ? "opx-gold-surface"
            : "border border-transparent opx-body hover:text-[color:var(--opx-heading)]"
        }`}
      >
        USD ($)
      </button>
    </div>
  );
}

export function PlanPriceDisplay({ planId }: { planId: PlanDefinition["id"] }) {
  const { currency } = usePreferences();
  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];

  const primary =
    currency === "ZAR" ? plan.priceZarDisplay : plan.priceUsdDisplay;
  const secondary =
    currency === "ZAR" ? plan.priceUsdDisplay : plan.priceZarDisplay;

  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-extrabold tracking-tight opx-heading sm:text-4xl">
          {primary}
        </span>
        <span className="text-sm font-semibold opx-body">({secondary})</span>
      </div>
      <span className="opx-gold-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold sm:ml-auto">
        {plan.trialLabel}
      </span>
    </div>
  );
}

export function SavingsComparisonPanel() {
  const { currency } = usePreferences();

  const totalZar = REPLACED_TOOLS.reduce(
    (sum, item) => sum + item.estMonthlyZar,
    0
  );
  const totalUsd = REPLACED_TOOLS.reduce(
    (sum, item) => sum + item.estMonthlyUsd,
    0
  );

  const formatAmount = (zar: number, usd: number) =>
    currency === "ZAR" ? `~R${zar.toLocaleString("en-ZA")}/mo` : `~$${usd}/mo`;

  const soloSavings =
    currency === "ZAR"
      ? `~R${(totalZar - 149).toLocaleString("en-ZA")}/mo`
      : `~$${totalUsd - 9}/mo`;

  const businessSavings =
    currency === "ZAR"
      ? `~R${(totalZar - 399).toLocaleString("en-ZA")}/mo`
      : `~$${totalUsd - 22}/mo`;

  return (
    <div className="min-w-0 space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="min-w-0 rounded-2xl border opx-border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <Layers className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
            <span>Replaces 4–6 Monthly Apps</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold opx-heading">
            {formatAmount(totalZar, totalUsd)}
          </p>
          <p className="mt-1 text-xs leading-relaxed opx-body">
            Illustrative combined cost of separate quoting, CRM, receipt,
            mileage, and routing subscriptions.
          </p>
        </div>

        <div className="opx-gold-accent-card min-w-0 overflow-hidden rounded-2xl border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <TrendingDown className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
            <span>Illustrative Software Savings</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#9E7827] dark:text-[#C8A24A]">
            Up to {soloSavings} – {businessSavings}
          </p>
          <p className="mt-1 text-xs leading-relaxed opx-body">
            Compared against Solo ({currency === "ZAR" ? "R149/mo" : "~$9/mo"})
            or Business &amp; Workshop OS (
            {currency === "ZAR" ? "R399/mo" : "~$22/mo"}).
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border opx-border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <Clock className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
            <span>Admin Time Recaptured</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold opx-heading">
            ~5–10 hrs / week
          </p>
          <p className="mt-1 text-xs leading-relaxed opx-body">
            Less after-hours spreadsheet cleanup, missing slips, and duplicated
            client re-entry across tools.
          </p>
        </div>
      </div>

      <div className="min-w-0 overflow-hidden rounded-2xl border opx-border opx-canvas">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b opx-border opx-surface">
                <th className="px-4 py-3.5 text-xs font-bold tracking-wider uppercase opx-heading sm:px-5">
                  Separate Monthly Tool Replaced
                </th>
                <th className="px-4 py-3.5 text-xs font-bold tracking-wider uppercase opx-heading sm:px-5">
                  Typical Stack
                </th>
                <th className="px-4 py-3.5 text-xs font-bold tracking-wider uppercase opx-heading sm:px-5">
                  Illustrative Cost
                </th>
                <th className="px-4 py-3.5 text-xs font-bold tracking-wider uppercase opx-heading sm:px-5">
                  Included Inside Operix
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[color:var(--opx-border)]">
              {REPLACED_TOOLS.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-3.5 font-semibold opx-heading sm:px-5">
                    {row.category}
                  </td>
                  <td className="px-4 py-3.5 opx-body sm:px-5">{row.typicalStack}</td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold opx-body sm:px-5">
                    {formatAmount(row.estMonthlyZar, row.estMonthlyUsd)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#9E7827] dark:text-[#C8A24A] sm:px-5">
                    {row.operixModule}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 opx-border opx-surface">
                <td className="px-4 py-4 font-bold opx-heading sm:px-5" colSpan={2}>
                  Fragmented Multi-App Total vs. One Operix Biz OS
                </td>
                <td className="px-4 py-4 font-mono text-sm font-extrabold opx-heading sm:px-5">
                  {formatAmount(totalZar, totalUsd)}
                </td>
                <td className="px-4 py-4 font-extrabold text-[#9E7827] dark:text-[#C8A24A] sm:px-5">
                  {currency === "ZAR"
                    ? "R149/mo Solo • R399/mo Business"
                    : "~$9/mo Solo • ~$22/mo Business"}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <p className="text-xs leading-relaxed opx-body">
        <strong>Illustrative Estimate Notice:</strong> All monthly software
        consolidation amounts, currency conversions, and ~5–10 admin hours/week
        time-recapture figures are illustrative planning examples only. Actual
        cost savings and time recovered vary by business size, trade workflow,
        team adoption, and existing subscriptions.
      </p>
    </div>
  );
}
