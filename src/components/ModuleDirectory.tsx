"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  Globe,
  Landmark,
  Mic,
  Palette,
  Radar,
  Receipt,
  Route,
  ScanLine,
  Sparkles,
} from "lucide-react";
import {
  OPERIX_MODULES,
  type ModuleIconName,
  type OperixModuleItem,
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

function ModuleDetailContent({ mod }: { mod: OperixModuleItem }) {
  const Icon = MODULE_ICONS[mod.icon];
  const isBusinessOnly = mod.planBadge === "Business & Workshop OS";

  return (
    <div className="opx-gold-accent-card opx-fade-in overflow-hidden rounded-2xl border opx-canvas p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b opx-border pb-4 sm:flex-row sm:items-start">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className="opx-gold-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
            <Icon className="h-5 w-5" aria-hidden={true} />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#9E7827] dark:text-[#C8A24A]">
                MODULE {mod.number} DETAILS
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
            <h4 className="mt-1 text-lg font-extrabold leading-snug opx-heading sm:text-xl">
              {mod.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed opx-body">
              {mod.description}
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {mod.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 rounded-xl border opx-border opx-surface px-3.5 py-3 text-sm leading-relaxed opx-body"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col justify-between gap-2.5 border-t opx-border pt-3.5 sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E7827] dark:text-[#C8A24A]">
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Included in 14-day free trial</span>
        </p>
        <Link
          href="#pricing"
          className="inline-flex items-center gap-1.5 text-xs font-bold opx-heading underline decoration-[#9E7827] underline-offset-2 transition-colors hover:text-[#9E7827] dark:decoration-[#C8A24A] dark:hover:text-[#C8A24A]"
        >
          <span>Compare Solo &amp; Business OS plans</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function ModuleDirectory() {
  const [activeId, setActiveId] = useState<string>(OPERIX_MODULES[0].id);

  const activeModule =
    OPERIX_MODULES.find((mod) => mod.id === activeId) ?? OPERIX_MODULES[0];

  return (
    <div className="mt-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
            Complete Functions &amp; Modules Directory
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold tracking-tight opx-heading sm:text-2xl">
            Everything Inside Operix (10 Integrated Modules)
          </h3>
          <p className="mt-1 text-xs font-medium opx-body sm:text-sm">
            Select any module below to inspect what is included inside the app.
          </p>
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
          const isActive = mod.id === activeModule.id;
          const isBusinessOnly = mod.planBadge === "Business & Workshop OS";
          const mobileDrawerId = `module-drawer-${mod.id}`;

          return (
            <div key={mod.id} className="flex min-w-0 flex-col gap-3">
              <button
                type="button"
                onClick={() => setActiveId(mod.id)}
                aria-expanded={isActive}
                aria-controls="module-detail-panel-desktop"
                className={`group flex h-full w-full min-w-0 cursor-pointer gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all sm:gap-4 sm:p-5 ${
                  isActive
                    ? "opx-gold-accent-card opx-canvas shadow-sm"
                    : "opx-border opx-canvas hover:border-[#9E7827]/80"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "opx-gold-surface"
                      : "opx-border opx-surface text-[#9E7827] group-hover:border-[#9E7827]/60 dark:text-[#C8A24A]"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden={true} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-[#9E7827] dark:text-[#C8A24A]">
                      MODULE {mod.number}
                      {isActive ? " • SELECTED" : ""}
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

                  <div className="mt-3 flex items-center justify-between gap-2 text-xs font-semibold">
                    <span
                      className={
                        isActive
                          ? "text-[#9E7827] dark:text-[#C8A24A]"
                          : "opx-body group-hover:text-[#9E7827] dark:group-hover:text-[#C8A24A]"
                      }
                    >
                      {isActive ? "Viewing module details" : "Inspect module"}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9E7827] transition-transform duration-150 dark:text-[#C8A24A] ${
                        isActive ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>

              {/* Mobile inline drawer directly below the tapped card */}
              {isActive ? (
                <div
                  id={mobileDrawerId}
                  role="region"
                  aria-label={`${mod.title} details`}
                  className="md:hidden"
                >
                  <ModuleDetailContent mod={mod} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Desktop detail panel directly below the 10-module grid */}
      <div
        id="module-detail-panel-desktop"
        role="region"
        aria-live="polite"
        aria-label={`${activeModule.title} details`}
        className="mt-6 hidden md:block"
      >
        <ModuleDetailContent key={activeModule.id} mod={activeModule} />
      </div>
    </div>
  );
}
