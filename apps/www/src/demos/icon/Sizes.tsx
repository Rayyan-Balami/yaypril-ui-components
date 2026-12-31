import { Icon } from "@/components/ui/icon";

export function IconSizesDemo() {
  return (
    <>
      <Icon name="shield" className="size-3" />
      <Icon name="shield" />
      <Icon name="shield" className="size-6" />
      <Icon name="shield" className="size-10" />
      <Icon name="shield" className="size-6 text-muted-foreground" />
      <Icon name="shield" className="size-6 text-destructive" />
    </>
  );
}
