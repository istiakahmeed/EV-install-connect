"use client";

import * as React from "react";
import { X } from "lucide-react";
import { CHARGER_BRANDS, SERVICE_CATEGORIES } from "@/lib/data/catalog";

export interface EditableInstallerData {
  id?: string;
  name: string;
  slug?: string;
  citySlug: string;
  shortDescription: string;
  description: string;
  postcodeAreas: string[];
  serviceAreas: string[];
  segments: Array<"residential" | "commercial">;
  services: string[];
  chargerBrands: string[];
  websiteUrl: string | null;
  phoneDisplay: string | null;
  emailDisplay: string | null;
  openingHoursSummary: string | null;
  registrationNote: string;
  isDemoRecord: boolean;
  isSponsored: boolean;
  companyClaimed: boolean;
  companyRegistrationChecked: boolean;
  certificationIndependentlyVerified: boolean;
  contactDetailsConfirmed: boolean;
}

export function InstallerEditorModal({
  open,
  initial,
  cities,
  onClose,
  onSaved,
}: {
  open: boolean;
  initial: EditableInstallerData | null;
  cities: Array<{ slug: string; name: string; region: string }>;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const isEditing = Boolean(initial?.id);
  const [name, setName] = React.useState("");
  const [citySlug, setCitySlug] = React.useState(cities[0]?.slug ?? "london");
  const [shortDescription, setShortDescription] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [postcodeAreas, setPostcodeAreas] = React.useState("");
  const [serviceAreas, setServiceAreas] = React.useState("");
  const [segments, setSegments] = React.useState<Array<"residential" | "commercial">>([
    "residential",
  ]);
  const [services, setServices] = React.useState<string[]>([
    "home-ev-charger-installation",
  ]);
  const [chargerBrands, setChargerBrands] = React.useState<string[]>([
    "ohme",
    "hypervolt",
    "myenergi-zappi",
  ]);
  const [websiteUrl, setWebsiteUrl] = React.useState("");
  const [phoneDisplay, setPhoneDisplay] = React.useState("");
  const [emailDisplay, setEmailDisplay] = React.useState("");
  const [openingHoursSummary, setOpeningHoursSummary] = React.useState("");
  const [registrationNote, setRegistrationNote] = React.useState("");
  const [schemeCode, setSchemeCode] = React.useState("NICEIC");
  const [isDemoRecord, setIsDemoRecord] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    setError(null);
    if (initial) {
      setName(initial.name);
      setCitySlug(initial.citySlug || cities[0]?.slug || "london");
      setShortDescription(initial.shortDescription);
      setDescription(initial.description);
      setPostcodeAreas(initial.postcodeAreas.join(", "));
      setServiceAreas(initial.serviceAreas.join(", "));
      setSegments(initial.segments.length > 0 ? initial.segments : ["residential"]);
      setServices(
        initial.services.length > 0
          ? initial.services
          : ["home-ev-charger-installation"]
      );
      setChargerBrands(initial.chargerBrands);
      setWebsiteUrl(initial.websiteUrl ?? "");
      setPhoneDisplay(initial.phoneDisplay ?? "");
      setEmailDisplay(initial.emailDisplay ?? "");
      setOpeningHoursSummary(initial.openingHoursSummary ?? "");
      setRegistrationNote(initial.registrationNote ?? "");
      setIsDemoRecord(initial.isDemoRecord);
    } else {
      setName("");
      setCitySlug(cities[0]?.slug ?? "london");
      setShortDescription("");
      setDescription("");
      setPostcodeAreas("SW, W, NW");
      setServiceAreas(cities[0]?.name ?? "London");
      setSegments(["residential", "commercial"]);
      setServices(["home-ev-charger-installation"]);
      setChargerBrands(["ohme", "hypervolt", "myenergi-zappi"]);
      setWebsiteUrl("");
      setPhoneDisplay("");
      setEmailDisplay("");
      setOpeningHoursSummary("Mon–Fri 08:00–17:30");
      setRegistrationNote("");
      setSchemeCode("NICEIC");
      setIsDemoRecord(false);
    }
  }, [open, initial, cities]);

  if (!open) return null;

  function toggleValue(list: string[], value: string, setter: (v: string[]) => void) {
    if (list.includes(value)) {
      if (list.length === 1) return;
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const parsedPostcodes = postcodeAreas
      .split(/[,;\s]+/)
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const parsedServiceAreas = serviceAreas
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: name.trim(),
      citySlug,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      postcodeAreas: parsedPostcodes,
      serviceAreas:
        parsedServiceAreas.length > 0
          ? parsedServiceAreas
          : [cities.find((c) => c.slug === citySlug)?.name ?? "UK"],
      segments,
      services,
      chargerBrands,
      websiteUrl: websiteUrl.trim() || null,
      phoneDisplay: phoneDisplay.trim() || null,
      emailDisplay: emailDisplay.trim() || null,
      openingHoursSummary: openingHoursSummary.trim() || null,
      registrationNote: registrationNote.trim(),
      isDemoRecord,
      ...(!isEditing && schemeCode !== "NONE"
        ? {
            certifications: [
              {
                code: schemeCode,
                label: `${schemeCode} Registered Installer`,
                issuingBody: schemeCode,
                verificationState: "self_declared" as const,
              },
            ],
          }
        : {}),
    };

    try {
      const endpoint = isEditing
        ? `/api/admin/installers/${initial!.id}`
        : "/api/admin/installers";
      const res = await fetch(endpoint, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        error?: string;
        installer?: { name: string };
      };
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Unable to save installer.");
        return;
      }
      onSaved(
        isEditing
          ? `Updated ${json.installer?.name ?? name}.`
          : `Created live listing for ${json.installer?.name ?? name}.`
      );
      onClose();
    } catch {
      setError("Network error while saving installer.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="installer-editor-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[26px] border border-border-strong bg-white p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2
              id="installer-editor-title"
              className="text-lg font-bold text-obsidian"
            >
              {isEditing ? "Edit installer listing" : "Add live UK installer"}
            </h2>
            <p className="text-xs text-muted">
              Changes immediately publish and revalidate directory, city hub, and sitemap routes.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted hover:bg-canvas hover:text-obsidian cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Company name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Thames EV Electrical Ltd"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Primary UK city hub *
              </label>
              <select
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              >
                {cities.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.region})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-bold text-obsidian">
              Short summary (shown on directory cards) *
            </label>
            <input
              type="text"
              required
              minLength={10}
              maxLength={320}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="NICEIC-registered domestic & workplace EV charger specialists across Greater London."
              className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-bold text-obsidian">
              Full profile description *
            </label>
            <textarea
              required
              minLength={20}
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed overview of electrical installation capabilities, DNO notifications, and hardware experience..."
              className="w-full rounded-xl border border-border-strong bg-canvas p-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Postcode areas (comma-separated) *
              </label>
              <input
                type="text"
                required
                value={postcodeAreas}
                onChange={(e) => setPostcodeAreas(e.target.value)}
                placeholder="SW, W, NW, TW"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Service areas (comma-separated) *
              </label>
              <input
                type="text"
                required
                value={serviceAreas}
                onChange={(e) => setServiceAreas(e.target.value)}
                placeholder="Central London, Surrey, Middlesex"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Business email
              </label>
              <input
                type="email"
                value={emailDisplay}
                onChange={(e) => setEmailDisplay(e.target.value)}
                placeholder="quotes@company.co.uk"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Telephone
              </label>
              <input
                type="text"
                value={phoneDisplay}
                onChange={(e) => setPhoneDisplay(e.target.value)}
                placeholder="020 7946 0000"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Website URL
              </label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://company.co.uk"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-bold text-obsidian">
                Opening hours summary
              </label>
              <input
                type="text"
                value={openingHoursSummary}
                onChange={(e) => setOpeningHoursSummary(e.target.value)}
                placeholder="Mon–Fri 08:00–17:30"
                className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
              />
            </div>

            {!isEditing ? (
              <div>
                <label className="mb-1 block font-bold text-obsidian">
                  Initial electrical scheme
                </label>
                <select
                  value={schemeCode}
                  onChange={(e) => setSchemeCode(e.target.value)}
                  className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
                >
                  <option value="NICEIC">NICEIC</option>
                  <option value="NAPIT">NAPIT</option>
                  <option value="ECA">ECA</option>
                  <option value="SELECT">SELECT (Scotland)</option>
                  <option value="OZEV">OZEV Authorised</option>
                  <option value="NONE">None yet</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="mb-1 block font-bold text-obsidian">
                  Registration / audit note
                </label>
                <input
                  type="text"
                  value={registrationNote}
                  onChange={(e) => setRegistrationNote(e.target.value)}
                  className="h-10 w-full rounded-xl border border-border-strong bg-canvas px-3 text-obsidian focus:border-obsidian focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>

          <div>
            <p className="mb-1.5 font-bold text-obsidian">Customer sectors</p>
            <div className="flex flex-wrap gap-2">
              {(["residential", "commercial"] as const).map((seg) => {
                const active = segments.includes(seg);
                return (
                  <button
                    key={seg}
                    type="button"
                    onClick={() =>
                      toggleValue(segments, seg, (next) =>
                        setSegments(next as Array<"residential" | "commercial">)
                      )
                    }
                    className={`rounded-full px-3 py-1 font-bold capitalize cursor-pointer ${
                      active
                        ? "bg-obsidian text-aqua"
                        : "bg-canvas text-muted ring-1 ring-border"
                    }`}
                  >
                    {seg}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 font-bold text-obsidian">Services offered</p>
            <div className="flex flex-wrap gap-1.5">
              {SERVICE_CATEGORIES.map((srv) => {
                const active = services.includes(srv.slug);
                return (
                  <button
                    key={srv.slug}
                    type="button"
                    onClick={() => toggleValue(services, srv.slug, setServices)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      active
                        ? "bg-mint text-obsidian"
                        : "bg-canvas text-muted ring-1 ring-border"
                    }`}
                  >
                    {srv.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 font-bold text-obsidian">Supported charger brands</p>
            <div className="flex flex-wrap gap-1.5">
              {CHARGER_BRANDS.map((brand) => {
                const active = chargerBrands.includes(brand.slug);
                return (
                  <button
                    key={brand.slug}
                    type="button"
                    onClick={() =>
                      setChargerBrands((prev) =>
                        prev.includes(brand.slug)
                          ? prev.filter((b) => b !== brand.slug)
                          : [...prev, brand.slug]
                      )
                    }
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      active
                        ? "bg-obsidian text-white"
                        : "bg-canvas text-muted ring-1 ring-border"
                    }`}
                  >
                    {brand.name}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 pt-1 font-medium text-muted cursor-pointer">
            <input
              type="checkbox"
              checked={isDemoRecord}
              onChange={(e) => setIsDemoRecord(e.target.checked)}
              className="h-4 w-4 rounded accent-obsidian"
            />
            <span>Mark as demonstration record (excluded from sitemap &amp; search indexing)</span>
          </label>

          {error ? (
            <p className="rounded-xl bg-red-100 px-3.5 py-2 font-bold text-red-900">
              {error}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-2 border-t border-border pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-border-strong bg-white px-4 py-2 font-bold text-obsidian hover:border-obsidian cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-obsidian px-5 py-2 font-bold text-white hover:bg-forest cursor-pointer disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Publish live installer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
