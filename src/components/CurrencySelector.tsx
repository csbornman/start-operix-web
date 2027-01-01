"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  CURRENCY_REGIONS,
  getCurrencyRegion,
  type CurrencyCode,
} from "@/lib/site-config";
import { usePreferences } from "@/components/PreferencesProvider";

export interface CurrencySelectorProps {
  variant?: "header" | "bar";
  align?: "left" | "center" | "right";
}

export function CurrencySelector({
  variant = "header",
  align = "right",
}: CurrencySelectorProps) {
  const { currency, setCurrency } = usePreferences();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const listboxId = useId();

  const activeRegion = getCurrencyRegion(currency);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: CurrencyCode) => {
    setCurrency(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const isHeader = variant === "header";

  return (
    <div
      ref={containerRef}
      className={
        isHeader
          ? "relative inline-block shrink-0"
          : `relative w-full sm:w-auto ${
              align === "center" ? "mx-auto max-w-[268px]" : ""
            }`
      }
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`Select currency region. Currently ${activeRegion.label} — ${activeRegion.region}`}
        className={
          isHeader
            ? "opx-gold-pill inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 text-xs tracking-wide sm:px-3.5"
            : "opx-gold-pill inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-full px-4 text-xs tracking-wide sm:w-auto sm:min-w-[236px] sm:text-sm"
        }
      >
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {isHeader ? (
            <>
              <span>{activeRegion.code}</span>
              <span className="hidden sm:inline">({activeRegion.symbol})</span>
            </>
          ) : (
            <span>
              {activeRegion.label} · {activeRegion.region}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Global currency regions"
          className={`opx-dropdown-panel opx-fade-in absolute right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl p-1.5 ${
            isHeader
              ? "w-[212px] max-w-[calc(100vw-1.5rem)] sm:w-60"
              : "w-full min-w-[236px] max-w-[calc(100vw-2rem)] sm:w-64"
          }`}
        >
          <div className="border-b opx-border px-2.5 py-2">
            <p className="text-[11px] font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              Operix Global Regions (7)
            </p>
          </div>

          <div className="mt-1 space-y-0.5">
            {CURRENCY_REGIONS.map((item) => {
              const isSelected = item.code === currency;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item.code)}
                  className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[#C8A24A]/20 font-bold text-[#0F172A] dark:bg-[#C8A24A]/20 dark:text-[#F8FAFC]"
                      : "font-medium text-[#334155] hover:bg-[#FAF6EE] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]/80 dark:hover:text-[#F8FAFC]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                    <span className="inline-flex w-9 shrink-0 items-center justify-center rounded-md border border-[#9E7827]/40 bg-[#FAF6EE] px-1 py-0.5 font-mono text-[11px] font-bold text-[#9E7827] sm:w-10 dark:border-[#C8A24A]/40 dark:bg-[#0F172A] dark:text-[#C8A24A]">
                      {item.symbol}
                    </span>
                    <span className="min-w-0 truncate">
                      <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.code}
                      </span>{" "}
                      <span className="text-[#475569] dark:text-[#94A3B8]">
                        · {item.region}
                      </span>
                    </span>
                  </span>
                  {isSelected ? (
                    <Check
                      className="h-4 w-4 shrink-0 text-[#9E7827] dark:text-[#C8A24A]"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="mt-1 border-t opx-border px-2.5 py-2 text-[11px] leading-snug text-[#475569] dark:text-[#94A3B8]">
            Display estimate · Checkout settles via Whop
          </div>
        </div>
      ) : null}
    </div>
  );
}
