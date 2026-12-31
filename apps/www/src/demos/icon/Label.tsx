import { Icon } from "@/components/ui/icon";

export function IconLabelDemo() {
  return (
    <p className="flex items-center gap-2 text-sm">
      <Icon name="lock" aria-label="Private" />
      Quarterly report
    </p>
  );
}
