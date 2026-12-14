"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[AppError boundary]", error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blush text-obsidian">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-obsidian sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        We encountered an unexpected issue loading this page. Your request has
        been logged and you can safely try again.
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-muted">
          Reference: {error.digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-6 text-sm font-bold text-white transition-colors hover:bg-forest cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 text-aqua" aria-hidden="true" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full border border-border-strong bg-white px-6 text-sm font-bold text-obsidian transition-colors hover:border-obsidian"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}
