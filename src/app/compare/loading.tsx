export default function CompareLoading() {
  return (
    <div className="bg-canvas pb-20">
      <div className="border-b border-border bg-white pb-12 pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-44 animate-pulse rounded-full bg-border/60" />
          <div className="mt-5 h-11 w-80 max-w-full animate-pulse rounded-2xl bg-border/60" />
          <div className="mt-3 h-4 w-[520px] max-w-full animate-pulse rounded-full bg-border/50" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-2xl border border-border bg-white"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-[26px] border border-border bg-white" />
        <div className="h-64 animate-pulse rounded-[26px] border border-border bg-white" />
      </div>
    </div>
  );
}
