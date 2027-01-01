import { Spinner } from "@/components/ui/spinner";

export function SpinnerLabelDemo() {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner aria-label="Please wait" />
      Loading invoices
    </p>
  );
}
