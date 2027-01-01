"use client";

import React from "react";
import { Clock, Layers, TrendingDown } from "lucide-react";
import {
  formatConvertedAmount,
  formatPlanMonthlyPrice,
  PLANS,
  REPLACED_TOOLS,
  type PlanDefinition,
} from "@/lib/site-config";
import { CurrencySelector } from "@/components/CurrencySelector";
import { usePreferences } from "@/components/PreferencesProvider";

export function CurrencySelectorBar({
  align = "right",
}: {
  align?: "left" | "center" | "right";
}) {
  const alignClasses =
    align === "center"
      ? "items-center text-center"
      : "items-start sm:items-end sm:text-right";

  return (
    <div className={`flex w-full flex-col gap-1.5 sm:w-auto ${alignClasses}`}>
      <CurrencySelector variant="bar" align={align} />
      <p className="text-[11px] font-medium opx-body">
        7 global currencies · Checkout settles via Whop
      </p>
    </div>
  );
}

export function PlanPriceDisplay({ planId }: { planId: PlanDefinition["id"] }) {
  const { currency } = usePreferences();
  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];

  const primary = formatPlanMonthlyPrice(plan.priceZar, currency);
  const secondary =
    currency === "ZAR"
      ? `${formatPlanMonthlyPrice(plan.priceZar, "USD")} USD`
      : `${formatPlanMonthlyPrice(plan.priceZar, "ZAR")} ZAR`;

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
          <span className="text-3xl font-extrabold tracking-tight opx-heading sm:text-4xl">
            {primary}
          </span>
          <span className="text-sm font-semibold opx-body">({secondary})</span>
        </div>
        <span className="opx-gold-badge inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold sm:ml-auto">
          {plan.trialLabel}
        </span>
      </div>
      <p className="text-[11px] font-medium opx-body">
        {currency === "ZAR"
          ? "Billed securely via Whop after your 14-day free trial."
          : `Indicative ${currency} display estimate · Checkout settles via Whop.`}
      </p>
    </div>
  );
}

export function SavingsComparisonPanel() {
  const { currency } = usePreferences();

  const totalZar = REPLACED_TOOLS.reduce(
    (sum, item) => sum + item.estMonthlyZar,
    0
  );

  const formatMonthly = (zar: number) =>
    `~${formatConvertedAmount(zar, currency, { decimals: 0 })}/mo`;

  const soloPlanPrice = formatPlanMonthlyPrice(149, currency);
  const businessPlanPrice = formatPlanMonthlyPrice(399, currency);

  const soloSavings = formatMonthly(totalZar - 149);
  const businessSavings = formatMonthly(totalZar - 399);

  return (
    <div className="min-w-0 space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="min-w-0 rounded-2xl border opx-border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <Layers
              className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>Replaces 4–6 Monthly Apps</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums opx-heading">
            {formatMonthly(totalZar)}
          </p>
          <p className="mt-1 text-xs leading-relaxed opx-body">
            Illustrative combined cost of separate quoting, CRM, receipt,
            mileage, and routing subscriptions.
          </p>
        </div>

        <div className="opx-gold-accent-card min-w-0 overflow-hidden rounded-2xl border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <TrendingDown
              className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>Illustrative Software Savings</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#9E7827] dark:text-[#C8A24A]">
            Up to {soloSavings} – {businessSavings}
          </p>
          <p className="mt-1 text-xs leading-relaxed opx-body">
            Compared against Solo ({soloPlanPrice}) or Business &amp; Workshop
            OS ({businessPlanPrice}).
          </p>
        </div>

        <div className="min-w-0 rounded-2xl border opx-border opx-canvas p-5">
          <div className="flex items-center gap-2.5 text-sm font-bold opx-heading">
            <Clock
              className="h-5 w-5 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>Admin Time Recaptured</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums opx-heading">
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
                  <td className="px-4 py-3.5 opx-body sm:px-5">
                    {row.typicalStack}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs font-semibold tabular-nums opx-body sm:px-5">
                    {formatMonthly(row.estMonthlyZar)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#9E7827] dark:text-[#C8A24A] sm:px-5">
                    {row.operixModule}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 opx-border opx-surface">
                <td
                  className="px-4 py-4 font-bold opx-heading sm:px-5"
                  colSpan={2}
                >
                  Fragmented Multi-App Total vs. One Operix Biz OS
                </td>
                <td className="px-4 py-4 font-mono text-sm font-extrabold tabular-nums opx-heading sm:px-5">
                  {formatMonthly(totalZar)}
                </td>
                <td className="px-4 py-4 font-extrabold tabular-nums text-[#9E7827] dark:text-[#C8A24A] sm:px-5">
                  {soloPlanPrice} Solo • {businessPlanPrice} Business
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <p className="text-xs leading-relaxed opx-body">
        <strong>Illustrative Estimate Notice:</strong> All monthly software
        consolidation amounts, 7-region currency conversions, and ~5–10 admin
        hours/week time-recapture figures are illustrative planning examples
        only. Checkout settles via Whop. Actual cost savings and time recovered
        vary by business size, trade workflow, team adoption, and existing
        subscriptions.
      </p>
    </div>
  );
}
