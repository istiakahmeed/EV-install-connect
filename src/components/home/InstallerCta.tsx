import { ButtonLink } from "@/components/ui/Button";

export function InstallerCta() {
  return (
    <section className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-obsidian px-6 py-12 text-white shadow-[0_24px_60px_-24px_rgba(5,25,25,0.45)] sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(86,223,207,0.8) 0%, rgba(10,186,181,0.35) 60%, transparent 100%)",
            }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full border border-mint/25 bg-mint/10 px-3 py-1 text-xs font-medium text-mint">
                For UK electrical contractors
              </span>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Are you a qualified UK EV charger installation company?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Create a free business profile, verify your electrical scheme
                membership, and receive structured installation enquiries
                matched to your postcode coverage and supported charger brands.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <ButtonLink
                href="/for-installers#register"
                variant="accent"
                size="lg"
                className="rounded-xl"
              >
                List your business
              </ButtonLink>
              <ButtonLink
                href="/for-installers"
                variant="outline"
                size="lg"
                className="rounded-xl border-white/20 bg-white/5 text-white hover:border-aqua hover:bg-white/10"
              >
                How listings work
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
