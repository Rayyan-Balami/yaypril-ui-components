import { Spinner } from "@/components/ui/spinner";

export function SpinnerSizesDemo() {
  return (
    <>
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-foreground" />
    </>
  );
}
