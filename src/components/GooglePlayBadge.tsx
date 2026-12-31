"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

const PLAY_TOAST_EVENT = "opx-play-toast";
const DEFAULT_TOAST_MESSAGE =
  "Android app launching soon — start on Web today";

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
}

export function GooglePlayBadge({
  className,
  align = "start",
}: GooglePlayBadgeProps) {
  const handleClick = () => {
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/#pricing";
    }

    window.dispatchEvent(
      new CustomEvent(PLAY_TOAST_EVENT, {
        detail: { message: DEFAULT_TOAST_MESSAGE },
      })
    );
  };

  return (
    <div
      className={`inline-flex flex-col ${
        align === "center" ? "items-center" : "items-start"
      } ${className ?? ""}`}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label="Get Operix on Google Play — Android App Coming Soon. Click to jump to 14-day free trial on Web."
        className="inline-flex h-[52px] min-w-[178px] cursor-pointer items-center gap-2.5 rounded-[8px] border border-[#A6A6A6] bg-[#000000] px-3.5 text-left text-white shadow-sm transition-all duration-150 hover:border-white/90 hover:brightness-110 active:translate-y-[1px]"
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
      </button>
      <span className="mt-1.5 text-[11px] font-medium tracking-wide opx-body">
        Android App • Coming Soon
      </span>
    </div>
  );
}

export function GooglePlayToastHost() {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleToast = (event: Event) => {
      const customEvent = event as CustomEvent<{ message?: string }>;
      const nextMessage = customEvent.detail?.message ?? DEFAULT_TOAST_MESSAGE;
      setMessage(nextMessage);

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setMessage(null);
        timerRef.current = null;
      }, 4500);
    };

    window.addEventListener(PLAY_TOAST_EVENT, handleToast);
    return () => {
      window.removeEventListener(PLAY_TOAST_EVENT, handleToast);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
    >
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8A661D] bg-[#07090E]/95 px-4 py-3 text-sm font-medium text-[#F8FAFC] shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <span className="opx-gold-surface inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{message}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            if (timerRef.current !== null) {
              window.clearTimeout(timerRef.current);
              timerRef.current = null;
            }
            setMessage(null);
          }}
          aria-label="Dismiss notification"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
