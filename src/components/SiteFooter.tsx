import Link from "next/link";
import React from "react";
import { ExternalLink, Mail, MessageCircle } from "lucide-react";
import { LEGAL_ROUTES, SITE } from "@/lib/site-config";

export function SiteFooter({ crest }: { crest: React.ReactNode }) {
  return (
    <footer className="border-t opx-border opx-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {crest}
              <div>
                <p className="text-base font-extrabold opx-heading">
                  {SITE.productName}
                </p>
                <p className="text-xs opx-body">
                  Built by Shongololo Digital
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed opx-body">
              {SITE.productName} • {SITE.legalEntity} • {SITE.location}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border opx-border opx-canvas px-3.5 text-sm font-medium opx-heading transition-colors hover:border-[#8A661D]"
              >
                <Mail className="h-4 w-4 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border opx-border opx-canvas px-3.5 text-sm font-medium opx-heading transition-colors hover:border-[#8A661D]"
              >
                <MessageCircle className="h-4 w-4 text-[#9E7827] dark:text-[#C8A24A]" aria-hidden="true" />
                <span>WhatsApp Support ({SITE.phoneDisplay})</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider uppercase opx-heading">
              Platform &amp; Ecosystem
            </h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <a
                  href={SITE.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm opx-body transition-colors hover:text-[color:var(--opx-heading)]"
                >
                  <span>Operix Web App Login</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.agencyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm opx-body transition-colors hover:text-[color:var(--opx-heading)]"
                >
                  <span>Shongololo Digital Agency</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link
                  href="/#pricing"
                  className="inline-flex min-h-[44px] items-center text-sm opx-body transition-colors hover:text-[color:var(--opx-heading)]"
                >
                  Plans &amp; 14-Day Free Trial
                </Link>
              </li>
              <li>
                <Link
                  href="/#walkthroughs"
                  className="inline-flex min-h-[44px] items-center text-sm opx-body transition-colors hover:text-[color:var(--opx-heading)]"
                >
                  30s Trade Walkthroughs
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider uppercase opx-heading">
              Legal, Tax &amp; Compliance
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 md:grid-cols-1">
              {LEGAL_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="inline-flex min-h-[44px] items-center text-sm opx-body transition-colors hover:text-[color:var(--opx-heading)]"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t opx-border pt-6 text-xs opx-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalEntity}. All rights reserved.
          </p>
          <p>
            Zero third-party ad pixels • POPIA &amp; GDPR aligned • Effective{" "}
            {SITE.effectiveDate}
          </p>
        </div>
      </div>
    </footer>
  );
}
