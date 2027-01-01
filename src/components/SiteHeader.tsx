"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ArrowRight, LogIn, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/site-config";
import { usePreferences } from "@/components/PreferencesProvider";

export function SiteHeader({ crest }: { crest: React.ReactNode }) {
  const { theme, currency, mounted, toggleTheme, toggleCurrency } =
    usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b opx-border opx-canvas/95 backdrop-blur-md supports-[backdrop-filter]:bg-[color:var(--opx-canvas)]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-xl pr-1 transition-opacity hover:opacity-90 sm:flex-initial sm:gap-3 sm:pr-2"
          aria-label="Operix: Quotes, CRM & Biz OS Home"
        >
          {crest}
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-base font-extrabold tracking-tight opx-heading sm:text-lg">
              Operix
            </span>
            <span className="block truncate text-[10px] font-medium opx-body sm:text-[11px]">
              Quotes, CRM &amp; Biz OS
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium opx-body transition-colors hover:bg-[color:var(--opx-surface)] hover:text-[color:var(--opx-heading)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleCurrency}
            aria-label={`Switch display currency. Current currency: ${currency}`}
            title="Toggle ZAR / USD display currency"
            className="inline-flex min-h-[44px] min-w-[60px] items-center justify-center rounded-xl border opx-border opx-surface px-2 text-[11px] font-bold tracking-wide opx-heading transition-colors hover:border-[#9E7827] sm:min-w-[68px] sm:px-3 sm:text-xs"
          >
            <span
              className={
                currency === "ZAR"
                  ? "text-[#9E7827] dark:text-[#C8A24A]"
                  : "opacity-55"
              }
            >
              ZAR
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span
              className={
                currency === "USD"
                  ? "text-[#9E7827] dark:text-[#C8A24A]"
                  : "opacity-55"
              }
            >
              USD
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? theme === "dark"
                  ? "Switch to Light theme"
                  : "Switch to Dark theme"
                : "Toggle color theme"
            }
            title={
              mounted
                ? theme === "dark"
                  ? "Switch to Light theme"
                  : "Switch to Dark theme"
                : "Toggle color theme"
            }
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl border opx-border opx-surface opx-heading transition-colors hover:border-[#9E7827]"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-[#C8A24A]" aria-hidden="true" />
            )}
          </button>

          <a
            href={SITE.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-xl border opx-border opx-surface px-3.5 text-sm font-semibold opx-heading transition-colors hover:border-[#9E7827] md:inline-flex"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Login</span>
          </a>

          <Link
            href="/#pricing"
            className="opx-btn-primary hidden items-center justify-center gap-1.5 rounded-xl px-4 text-sm sm:inline-flex"
          >
            <span>Start 14-Day Free Trial</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl border opx-border opx-surface opx-heading lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t opx-border opx-surface px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold opx-heading transition-colors hover:bg-[color:var(--opx-canvas)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t opx-border pt-4">
            <a
              href={SITE.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="opx-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 text-sm"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Login to Operix App</span>
            </a>
            <Link
              href="/#pricing"
              onClick={() => setMobileOpen(false)}
              className="opx-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 text-sm"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
