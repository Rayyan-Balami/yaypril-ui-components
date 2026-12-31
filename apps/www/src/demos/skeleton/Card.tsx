import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCardDemo() {
  return (
    <section
      className="flex w-full max-w-xs flex-col gap-3"
      aria-label="Loading article"
      aria-busy="true"
    >
      <Skeleton className="aspect-video w-full rounded-lg" />
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-1/2" />
    </section>
  );
}
