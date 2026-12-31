import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonDemo() {
  return (
    <section
      className="flex w-full max-w-xs items-center gap-3"
      aria-label="Loading profile"
      aria-busy="true"
    >
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </section>
  );
}
