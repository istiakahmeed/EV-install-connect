import { Skeleton } from "@/components/ui/Skeleton";

export default function InstallersLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-6 h-10 w-80" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <Skeleton className="mt-8 h-24 w-full" />
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <Skeleton key={idx} className="h-80 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
}
