import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold text-brand tabular-nums">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
        The page you requested could not be found or may have moved. You can
        search the UK installer directory or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" variant="primary" size="md">
          Return home
        </ButtonLink>
        <ButtonLink href="/installers" variant="outline" size="md">
          Browse installers
        </ButtonLink>
      </div>
    </div>
  );
}
