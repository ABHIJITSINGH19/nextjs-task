import { HeroSkeleton, MovieGridSkeleton } from "@/components/ui/Skeleton";
import { Skeleton } from "@/components/ui/Skeleton";

export default function MovieLoading() {
  return (
    <>
      <HeroSkeleton />
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <Skeleton className="h-4 w-64" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="w-32 shrink-0 space-y-2">
              <Skeleton className="aspect-[2/3] w-full rounded-lg" />
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
        <MovieGridSkeleton count={10} />
      </div>
    </>
  );
}
