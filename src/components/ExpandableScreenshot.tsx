"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

export interface ExpandableScreenshotProps {
  src: string;
  alt: string;
  label: string;
  eyebrow: string;
  caption?: string;
  priority?: boolean;
  variant?: "hero" | "module";
  className?: string;
  imgClassName?: string;
}

export function ExpandableScreenshot({
  src,
  alt,
  label,
  eyebrow,
  caption,
  priority = false,
  variant = "module",
  className,
  imgClassName,
}: ExpandableScreenshotProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const triggerElement = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerElement?.focus();
    };
  }, [open]);

  const isHero = variant === "hero";

  return (
    <>
      <figure
        className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border opx-border opx-canvas shadow-sm transition-colors hover:border-[#9E7827] ${className ?? ""}`}
      >
        <div className="flex items-center justify-between gap-2 border-b opx-border opx-surface px-3.5 py-2.5 sm:px-4">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold tracking-wider text-[#9E7827] uppercase dark:text-[#C8A24A]">
              {eyebrow}
            </p>
            <p className="truncate text-sm font-extrabold opx-heading">
              {label}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border opx-border opx-canvas px-2.5 py-1 text-[11px] font-semibold opx-body transition-colors group-hover:border-[#9E7827] group-hover:text-[#9E7827] dark:group-hover:text-[#C8A24A]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>Expand</span>
          </span>
        </div>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Expand full-size screenshot: ${label}`}
          className={`relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] ${
            isHero
              ? "bg-[#F4EFE3] p-3.5 sm:p-4 dark:bg-[#0B1120]"
              : "bg-[#F4EFE3] p-4 sm:p-5 dark:bg-[#0B1120]"
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-100"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at top right, rgba(200, 162, 74, 0.12), transparent 58%)",
            }}
          />
          <div
            className={`relative mx-auto flex items-center justify-center ${
              isHero
                ? "max-w-[330px] sm:max-w-[356px]"
                : "max-w-[360px] sm:max-w-[400px]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              decoding="async"
              loading={priority ? "eager" : "lazy"}
              className={
                imgClassName ??
                (isHero
                  ? "max-h-[470px] w-full rounded-xl border border-[#E2D9C5] object-contain shadow-md transition-transform duration-200 group-hover:scale-[1.01] sm:max-h-[505px] dark:border-[#1E293B]"
                  : "h-[480px] w-full rounded-xl border border-[#E2D9C5] bg-[#FAF7ED] object-contain shadow-md transition-transform duration-200 group-hover:scale-[1.01] sm:h-[560px] dark:border-[#1E293B]")
              }
            />
          </div>
        </button>

        {caption ? (
          <figcaption className="border-t opx-border opx-surface px-4 py-3 text-xs leading-relaxed opx-body">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      {mounted && open
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07090E]/90 p-3 backdrop-blur-sm sm:p-6"
            >
              <div
                onClick={(event) => event.stopPropagation()}
                className="relative flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#9E7827]/80 bg-[#0F172A] text-[#F8FAFC] shadow-2xl"
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] bg-[#07090E] px-4 py-3 sm:px-5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-[#C8A24A] uppercase">
                      {eyebrow}
                    </p>
                    <h2
                      id={titleId}
                      className="truncate text-sm font-extrabold text-[#F8FAFC] sm:text-base"
                    >
                      {label}
                    </h2>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close expanded screenshot"
                    className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#334155] bg-[#0F172A] text-[#F8FAFC] transition-colors hover:border-[#C8A24A] hover:text-[#C8A24A]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-1 items-center justify-center overflow-auto bg-[#07090E] p-3 sm:p-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt}
                    className="max-h-[76vh] w-auto max-w-full rounded-xl border border-[#1E293B] object-contain shadow-xl"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E293B] bg-[#0F172A] px-4 py-3 text-xs text-[#CBD5E1] sm:px-5">
                  <span className="max-w-xl">{caption ?? alt}</span>
                  <span className="shrink-0 font-medium text-[#C8A24A]">
                    Press Esc or click outside to close
                  </span>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
