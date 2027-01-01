import React, { useId } from "react";
import { SITE } from "@/lib/site-config";

function GooglePlayPrismIcon({ className }: { className?: string }) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className ?? "h-6 w-6 shrink-0"}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M3.18 1.56C2.76 1.84 2.5 2.34 2.5 2.96V21.04C2.5 21.66 2.76 22.16 3.18 22.44C3.61 22.73 4.18 22.74 4.71 22.45L20.52 13.45C21.14 13.1 21.5 12.58 21.5 12C21.5 11.42 21.14 10.9 20.52 10.55L4.71 1.55C4.18 1.26 3.61 1.27 3.18 1.56Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* Blue left facet */}
        <polygon points="1.8,0.8 14.1,12 1.8,23.2" fill="#4285F4" />
        {/* Green top facet */}
        <polygon points="1.8,0.8 17.2,9.2 13.8,12.2" fill="#34A853" />
        {/* Red bottom facet */}
        <polygon points="1.8,23.2 13.8,11.8 17.2,14.8" fill="#EA4335" />
        {/* Yellow right tip facet */}
        <polygon
          points="13.5,12 16.7,9.2 22.2,12 16.7,14.8"
          fill="#FBBC04"
        />
      </g>
    </svg>
  );
}

export interface GooglePlayBadgeProps {
  className?: string;
  align?: "start" | "center";
  fullWidthMobile?: boolean;
}

export function GooglePlayBadge({
  className,
  align = "start",
  fullWidthMobile = false,
}: GooglePlayBadgeProps) {
  const alignClass =
    align === "center"
      ? "items-center"
      : fullWidthMobile
        ? "items-center sm:items-start"
        : "items-start";

  return (
    <div
      className={`${
        fullWidthMobile ? "flex w-full sm:w-auto" : "inline-flex max-w-full"
      } flex-col ${alignClass} ${className ?? ""}`}
    >
      <a
        href={SITE.playStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get Operix: Quotes, CRM & Biz OS on Google Play — Available Now on Android & Web"
        className={`inline-flex h-[52px] min-w-[178px] max-w-full items-center gap-2.5 rounded-[8px] border border-[#9E7827] bg-[#000000] px-3.5 text-left text-white shadow-sm transition-all duration-150 hover:border-[#C8A24A] hover:brightness-110 active:translate-y-[1px] ${
          fullWidthMobile ? "w-full justify-center sm:w-auto sm:justify-start" : ""
        }`}
      >
        <GooglePlayPrismIcon className="h-[26px] w-[26px] shrink-0" />
        <span className="flex flex-col leading-none">
          <span className="text-[9.5px] font-medium tracking-[0.06em] text-white/95 uppercase">
            GET IT ON
          </span>
          <span className="mt-[2px] text-[17px] font-semibold tracking-[-0.02em] text-white">
            Google Play
          </span>
        </span>
      </a>
      <span className="mt-1.5 text-[11px] font-medium tracking-wide opx-body">
        Available Now on Android &amp; Web
      </span>
    </div>
  );
}
