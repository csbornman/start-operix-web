import Link from "next/link";
import React from "react";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#9E7827] bg-[#C8A24A]/15 text-[#7A5A16] dark:text-[#C8A24A]">
        <ShieldAlert className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-5 text-xs font-bold tracking-wider text-[#7A5A16] uppercase dark:text-[#C8A24A]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight opx-heading sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-base leading-relaxed opx-body">
        The page you requested could not be found on{" "}
        <span className="font-semibold opx-heading">
          start-operix.shongololodigital.com
        </span>
        . Return to the main Operix overview to explore plans and start your
        14-day free trial.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className="opx-btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 text-sm sm:text-base"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Operix Overview</span>
        </Link>
      </div>
    </div>
  );
}
