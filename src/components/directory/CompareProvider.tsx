"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Scale, ShieldCheck, X, ArrowUpRight } from "lucide-react";
import type { InstallerRecord } from "@/types/installer";
import { getBrandBySlug, getServiceBySlug } from "@/lib/data/catalog";
import { Modal } from "@/components/ui/Modal";
import { Button, ButtonLink } from "@/components/ui/Button";

const MAX_COMPARE = 3;
const STORAGE_KEY = "evic_compare_list_v1";

interface CompareContextValue {
  items: InstallerRecord[];
  isSelected: (id: string) => boolean;
  toggleInstaller: (installer: InstallerRecord) => void;
  removeInstaller: (id: string) => void;
  clearAll: () => void;
  openModal: () => void;
}

const CompareContext = React.createContext<CompareContextValue | null>(null);

export function useCompare(): CompareContextValue {
  const ctx = React.useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return ctx;
}

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<InstallerRecord[]>([]);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as InstallerRecord[];
        if (Array.isArray(parsed)) {
          setItems(parsed.slice(0, MAX_COMPARE));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const showToast = React.useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const isSelected = React.useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const toggleInstaller = React.useCallback(
    (installer: InstallerRecord) => {
      setItems((prev) => {
        const exists = prev.some((i) => i.id === installer.id);
        if (exists) {
          showToast(`Removed ${installer.name} from comparison`);
          return prev.filter((i) => i.id !== installer.id);
        }
        if (prev.length >= MAX_COMPARE) {
          showToast(
            `You can compare up to ${MAX_COMPARE} installers at a time. Remove one to add another.`
          );
          return prev;
        }
        showToast(`Added ${installer.name} to comparison`);
        return [...prev, installer];
      });
    },
    [showToast]
  );

  const removeInstaller = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearAll = React.useCallback(() => {
    setItems([]);
    setModalOpen(false);
  }, []);

  const openModal = React.useCallback(() => {
    setModalOpen(true);
  }, []);

  return (
    <CompareContext.Provider
      value={{
        items,
        isSelected,
        toggleInstaller,
        removeInstaller,
        clearAll,
        openModal,
      }}
    >
      {children}

      {/* Accessible toast feedback */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
            className="fixed right-4 top-20 z-50 max-w-sm rounded-xl border border-teal/40 bg-obsidian px-4 py-3 text-xs font-medium text-white shadow-lg"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating Comparison Dock */}
      <AnimatePresence>
        {items.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="region"
            aria-label="Installer comparison bar"
            className="fixed inset-x-3 bottom-4 z-40 mx-auto max-w-4xl rounded-2xl border border-teal/40 bg-obsidian/95 p-3 text-white shadow-2xl backdrop-blur-md sm:inset-x-6 sm:p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-aqua/15 px-2.5 py-1 text-xs font-semibold text-aqua tabular-nums">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  {items.length} / {MAX_COMPARE} selected
                </span>

                {items.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs text-white"
                  >
                    <span className="max-w-[140px] truncate font-medium">
                      {item.name.replace(" (Demo Listing)", "")}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeInstaller(item.id)}
                      aria-label={`Remove ${item.name} from comparison`}
                      className="rounded p-0.5 text-white/70 hover:bg-white/15 hover:text-white cursor-pointer"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearAll}
                  className="rounded-lg px-2.5 py-1.5 text-xs text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  Clear
                </button>
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={() => setModalOpen(true)}
                >
                  Compare side by side
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Side-by-Side Comparison Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Side-by-side installer comparison"
        description="Compare verification status, electrical schemes, supported UK charger brands, and postcode coverage."
        className="max-w-5xl"
      >
        {items.length === 0 ? (
          <p className="text-sm text-muted">
            Select up to 3 installers from the directory to compare them side by
            side.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="w-40 py-3 pr-4 text-xs font-semibold text-muted">
                    Criteria
                  </th>
                  {items.map((item) => (
                    <th key={item.id} className="px-3 py-3 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/installers/${item.slug}`}
                            onClick={() => setModalOpen(false)}
                            className="font-semibold text-forest hover:text-brand"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs font-normal text-muted">
                            {item.cityName}, {item.region}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeInstaller(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded p-1 text-muted hover:bg-tint hover:text-forest cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border text-xs">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    Certification verified
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-3.5">
                      {item.verification.certificationIndependentlyVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-mint/60 px-2.5 py-0.5 font-medium text-forest">
                          <ShieldCheck
                            className="h-3.5 w-3.5 text-brand"
                            aria-hidden="true"
                          />
                          Independently verified
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full bg-blush px-2.5 py-0.5 font-medium text-forest">
                          Pending / self-declared
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    4-tier check status
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-3.5 space-y-1">
                      {[
                        { ok: item.verification.companyClaimed, label: "Claimed" },
                        {
                          ok: item.verification.companyRegistrationChecked,
                          label: "Registration checked",
                        },
                        {
                          ok: item.verification.contactDetailsConfirmed,
                          label: "Contact confirmed",
                        },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center gap-1.5 text-ink/80"
                        >
                          <Check
                            className={
                              row.ok
                                ? "h-3.5 w-3.5 text-teal"
                                : "h-3.5 w-3.5 text-border-strong"
                            }
                            aria-hidden="true"
                          />
                          <span className={row.ok ? "text-forest" : "text-muted"}>
                            {row.label}
                          </span>
                        </div>
                      ))}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    Schemes listed
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-3.5 text-ink">
                      {item.certifications.map((c) => c.code).join(", ") || "—"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    Charger brands
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-3.5 text-ink">
                      {item.chargerBrands
                        .map((b) => getBrandBySlug(b)?.name)
                        .filter(Boolean)
                        .join(", ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    Services
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-3.5 text-ink">
                      {item.services
                        .map((s) => getServiceBySlug(s)?.shortName)
                        .filter(Boolean)
                        .join(", ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-forest">
                    Postcode areas
                  </td>
                  {items.map((item) => (
                    <td
                      key={item.id}
                      className="px-3 py-3.5 font-medium text-forest tabular-nums"
                    >
                      {item.postcodeAreas.join(", ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="py-4 pr-4 font-semibold text-forest">
                    Next step
                  </td>
                  {items.map((item) => (
                    <td key={item.id} className="px-3 py-4">
                      <div className="flex flex-col gap-2">
                        <ButtonLink
                          href={`/request-a-quote?installer=${item.slug}`}
                          variant="primary"
                          size="sm"
                          onClick={() => setModalOpen(false)}
                        >
                          Request quote
                        </ButtonLink>
                        <Link
                          href={`/installers/${item.slug}`}
                          onClick={() => setModalOpen(false)}
                          className="inline-flex items-center justify-center gap-1 text-xs font-medium text-brand hover:text-forest"
                        >
                          Full profile
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </CompareContext.Provider>
  );
}
