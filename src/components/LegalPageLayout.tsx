import Link from "next/link";
import React from "react";
import { ArrowLeft, Calendar, ShieldCheck } from "lucide-react";
import { LEGAL_ROUTES, SITE } from "@/lib/site-config";

export interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  currentPath: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  subtitle,
  currentPath,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border opx-border opx-surface px-4 text-sm font-semibold opx-heading transition-colors hover:border-[#9E7827]"
        >
          <ArrowLeft className="h-4 w-4 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
          <span>Back to Operix Overview</span>
        </Link>
      </div>

      <header className="min-w-0 rounded-2xl border opx-border opx-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="opx-gold-badge inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Legal &amp; Regulatory Governance</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border opx-border opx-canvas px-3 py-1 text-xs font-semibold opx-body">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Effective Date: {SITE.effectiveDate}</span>
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight opx-heading sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed opx-body">{subtitle}</p>

        <div className="mt-6 break-words rounded-xl border opx-border opx-canvas p-4 text-xs leading-relaxed opx-body sm:text-sm">
          <p className="font-bold opx-heading">{SITE.legalEntity}</p>
          <p className="mt-1">
            Product: {SITE.productName} ({SITE.canonicalUrl})
          </p>
          <p className="mt-0.5">Location: {SITE.location}</p>
          <p className="mt-0.5">
            Contact:{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="break-all font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading sm:break-normal"
            >
              {SITE.email}
            </a>{" "}
            • WhatsApp / Phone:{" "}
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[#9E7827] underline-offset-2 opx-heading"
            >
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>

        <nav
          aria-label="Legal documents navigation"
          className="mt-5 flex flex-wrap gap-2"
        >
          {LEGAL_ROUTES.map((route) => {
            const active = route.href === currentPath;
            return (
              <Link
                key={route.href}
                href={route.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl border px-3.5 text-xs font-bold transition-all ${
                  active
                    ? "opx-gold-surface"
                    : "opx-border opx-canvas opx-body hover:border-[#9E7827] hover:text-[color:var(--opx-heading)]"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <article className="mt-10 min-w-0 space-y-8 break-words text-sm leading-relaxed opx-body sm:text-base [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_h2]:text-[color:var(--opx-heading)] [&_li]:ml-5 [&_li]:list-disc [&_section]:rounded-2xl [&_section]:border [&_section]:border-[color:var(--opx-border)] [&_section]:bg-[color:var(--opx-surface)] [&_section]:p-5 [&_section]:sm:p-7 [&_strong]:text-[color:var(--opx-heading)] [&_ul]:mt-2.5 [&_ul]:space-y-1.5">
        {children}
      </article>
    </div>
  );
}
