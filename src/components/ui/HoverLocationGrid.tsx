"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

export interface HoverLocationItem {
  slug: string;
  name: string;
  region: string;
  dnoName: string;
  postcodeSample: string;
  installerCount: number;
}

/**
 * Aceternity-inspired card hover effect grid with shared Framer Motion layoutId highlight.
 */
export function HoverLocationGrid({ items }: { items: HoverLocationItem[] }) {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => (
        <Link
          key={item.slug}
          href={`/ev-charger-installers/${item.slug}`}
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
          onFocus={() => setHoveredIndex(idx)}
          onBlur={() => setHoveredIndex(null)}
          className="group relative block h-full p-1.5"
        >
          <AnimatePresence>
            {hoveredIndex === idx ? (
              <motion.span
                layoutId="locationHoverBackground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.16 } }}
                exit={{ opacity: 0, transition: { duration: 0.14, delay: 0.04 } }}
                className="absolute inset-0 block rounded-2xl bg-mint/55"
                aria-hidden="true"
              />
            ) : null}
          </AnimatePresence>

          <div className="relative z-10 flex h-full flex-col justify-between rounded-xl border border-border bg-white p-5 transition-colors duration-150 group-hover:border-teal/55">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-tint text-brand">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-forest">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted">{item.region}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4 space-y-1.5 text-xs">
                <p className="text-ink/80">
                  <span className="text-muted">DNO:</span> {item.dnoName}
                </p>
                <p className="text-muted tabular-nums">
                  Postcodes: {item.postcodeSample}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
              <span className="font-medium text-forest tabular-nums">
                {item.installerCount}{" "}
                {item.installerCount === 1 ? "demo listing" : "demo listings"}
              </span>
              <span className="font-medium text-brand">Explore</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
