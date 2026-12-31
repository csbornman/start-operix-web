import fs from "node:fs";
import path from "node:path";
import React from "react";

export type AssetSlotName =
  | "crest-shongololo.png"
  | "hero-operix-ui.webp"
  | "og-start-operix.png"
  | "shot-quotes.webp"
  | "shot-receipts.webp"
  | "shot-scanner.webp"
  | "shot-discovery.webp";

interface SlotMeta {
  defaultAlt: string;
  label: string;
  eyebrow: string;
  metrics: readonly { label: string; value: string }[];
  aspectClass: string;
}

const SLOT_METADATA: Record<AssetSlotName, SlotMeta> = {
  "crest-shongololo.png": {
    defaultAlt: "Shongololo Digital & Operix Shield Crest",
    label: "Shongololo Digital Crest",
    eyebrow: "Brand Crest",
    metrics: [],
    aspectClass: "aspect-square",
  },
  "hero-operix-ui.webp": {
    defaultAlt: "Operix: Quotes, CRM & Biz OS unified mobile and desktop command workspace",
    label: "Operix Command Dashboard",
    eyebrow: "Live Biz OS Preview Frame",
    metrics: [
      { label: "Active Quotes", value: "Quotes & CRM" },
      { label: "Snap Receipts", value: "SARS 2026/27 Ready" },
      { label: "Field Dispatch", value: "Mobile & Desktop" },
    ],
    aspectClass: "aspect-[16/10]",
  },
  "og-start-operix.png": {
    defaultAlt: "Operix: Quotes, CRM & Biz OS Open Graph preview card",
    label: "Operix Social Preview Card",
    eyebrow: "Open Graph Asset",
    metrics: [
      { label: "Brand", value: "Operix Biz OS" },
      { label: "Trial", value: "14-Day Free Trial" },
    ],
    aspectClass: "aspect-[1200/630]",
  },
  "shot-quotes.webp": {
    defaultAlt: "Operix quoting, CRM pipeline, and invoicing workflow screen",
    label: "Quotes, CRM & Invoices",
    eyebrow: "Module Preview",
    metrics: [
      { label: "Workflow", value: "Quote → Job → Invoice" },
      { label: "Channel", value: "Permissioned WhatsApp" },
    ],
    aspectClass: "aspect-[16/10]",
  },
  "shot-receipts.webp": {
    defaultAlt: "Operix Snap Receipt expense capture and SARS 2026/27 mileage logbook",
    label: "Snap Receipt & Mileage Logbook",
    eyebrow: "Module Preview",
    metrics: [
      { label: "Capture", value: "Transient Camera Scan" },
      { label: "Reference", value: "SARS 2026/27 • Global" },
    ],
    aspectClass: "aspect-[16/10]",
  },
  "shot-scanner.webp": {
    defaultAlt: "Operix AI Site Scanner, 5-Layer Materials List, and Workshop BOM",
    label: "AI Site Scanner & 5-Layer BOM",
    eyebrow: "Business & Workshop OS",
    metrics: [
      { label: "Estimator", value: "5-Layer Materials List" },
      { label: "Workshop", value: "Dispatch & BOM" },
    ],
    aspectClass: "aspect-[16/10]",
  },
  "shot-discovery.webp": {
    defaultAlt: "Operix Google Public Page discovery profile and 60-Style Lookbook & Try-On",
    label: "Google Discovery & Lookbook",
    eyebrow: "Growth & Showcase",
    metrics: [
      { label: "Discovery", value: "Google Public Page" },
      { label: "Visuals", value: "60-Style Try-On" },
    ],
    aspectClass: "aspect-[16/10]",
  },
};

function assetFileExists(name: AssetSlotName): boolean {
  try {
    const filePath = path.join(process.cwd(), "public", "assets", name);
    return fs.existsSync(filePath);
  } catch {
    return false;
  }
}

function ShieldCrestSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-10 w-10"}
      role="img"
      aria-label="Shongololo Digital & Operix Shield Crest"
    >
      <path
        d="M24 3L41 9.5V23.2C41 33.8 33.8 41.9 24 45C14.2 41.9 7 33.8 7 23.2V9.5L24 3Z"
        fill="#0F172A"
        stroke="#C8A24A"
        strokeWidth="2.4"
      />
      <path
        d="M24 7.5L36.8 12.4V23C36.8 31.2 31.3 37.6 24 40.2C16.7 37.6 11.2 31.2 11.2 23V12.4L24 7.5Z"
        fill="#07090E"
        stroke="#9E7827"
        strokeWidth="1.2"
      />
      <circle
        cx="24"
        cy="23"
        r="7.5"
        stroke="#C8A24A"
        strokeWidth="2.2"
      />
      <circle cx="24" cy="23" r="2.6" fill="#C8A24A" />
      <path
        d="M24 12.5V15.5M24 30.5V33.5M13.5 23H16.5M31.5 23H34.5"
        stroke="#9E7827"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface AssetSlotProps {
  name: AssetSlotName;
  alt?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  caption?: string;
}

export function AssetSlot({
  name,
  alt,
  className,
  imgClassName,
  priority = false,
  caption,
}: AssetSlotProps) {
  const meta = SLOT_METADATA[name];
  const resolvedAlt = alt ?? meta.defaultAlt;
  const exists = assetFileExists(name);

  if (name === "crest-shongololo.png") {
    if (exists) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/assets/${name}`}
          alt={resolvedAlt}
          width={40}
          height={40}
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          className={imgClassName ?? "h-10 w-10 rounded-lg object-contain"}
        />
      );
    }
    return <ShieldCrestSvg className={imgClassName ?? "h-10 w-10 shrink-0"} />;
  }

  if (exists) {
    return (
      <figure
        className={`overflow-hidden rounded-2xl border opx-border bg-[#07090E] ${className ?? ""}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/assets/${name}`}
          alt={resolvedAlt}
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          className={
            imgClassName ??
            `w-full ${meta.aspectClass} object-cover object-top`
          }
        />
        {caption ? (
          <figcaption className="border-t border-[#1E293B] bg-[#0F172A] px-4 py-2.5 text-xs text-[#CBD5E1]">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-[#9E7827]/60 bg-[#07090E] text-[#F8FAFC] shadow-lg ${className ?? ""}`}
    >
      <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0F172A] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#9E7827]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#C8A24A]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1E293B]" aria-hidden="true" />
          <span className="ml-2 text-xs font-semibold tracking-wide text-[#C8A24A] uppercase">
            {meta.eyebrow}
          </span>
        </div>
        <span className="rounded-md border border-[#1E293B] bg-[#07090E] px-2 py-0.5 font-mono text-[11px] text-[#CBD5E1]">
          /assets/{name}
        </span>
      </div>

      <div
        className={`relative flex flex-col justify-between p-5 sm:p-6 ${meta.aspectClass} bg-[radial-gradient(circle_at_top_right,rgba(200,162,74,0.16),transparent_55%)]`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-base font-bold text-[#F8FAFC] sm:text-lg">
              {meta.label}
            </p>
            <p className="mt-1 max-w-md text-xs text-[#CBD5E1] sm:text-sm">
              {resolvedAlt}
            </p>
          </div>
          <ShieldCrestSvg className="h-10 w-10 shrink-0 opacity-90" />
        </div>

        <div className="my-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {meta.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-[#1E293B] bg-[#0F172A]/90 px-3.5 py-2.5"
            >
              <p className="text-[11px] font-medium text-[#CBD5E1]">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#C8A24A] sm:text-sm">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E293B] pt-3 text-[11px] text-[#CBD5E1]">
          <span>operix.shongololodigital.com</span>
          <span className="font-medium text-[#C8A24A]">
            Ready for Phase-2 Screenshot Drop-In
          </span>
        </div>
      </div>

      {caption ? (
        <figcaption className="border-t border-[#1E293B] bg-[#0F172A] px-4 py-2.5 text-xs text-[#CBD5E1]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
