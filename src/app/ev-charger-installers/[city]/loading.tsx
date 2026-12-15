export default function CityHubLoading() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-12 pt-8 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 animate-pulse rounded bg-canvas" />
          <div className="mt-5 h-12 w-3/4 max-w-xl animate-pulse rounded-xl bg-canvas" />
          <div className="mt-3 h-5 w-2/3 max-w-lg animate-pulse rounded bg-canvas" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-12 sm:px-6 lg:px-8">
        <div className="h-16 animate-pulse rounded-[22px] border border-border bg-white" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-[24px] border border-border bg-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
