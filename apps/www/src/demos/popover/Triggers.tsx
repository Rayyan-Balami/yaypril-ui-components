import { Icon } from "@/components/ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const variants = [
  ["default", "Default"],
  ["brand", "Brand"],
  ["secondary", "Secondary"],
  ["secondary-outline", "Secondary outline"],
  ["outline", "Outline"],
  ["card", "Card"],
  ["link", "Link"],
  ["ghost", "Ghost"],
  ["ghost-strong", "Ghost strong"],
  ["destructive", "Destructive"],
] as const;

export function PopoverTriggersDemo() {
  return (
    <>
      {variants.map(([variant, label]) => (
        <Popover key={variant}>
          <PopoverTrigger variant={variant}>{label}</PopoverTrigger>
          <PopoverContent aria-label={label} className="w-44">
            {label} popover.
          </PopoverContent>
        </Popover>
      ))}
      <Popover>
        <PopoverTrigger size="sm">Small</PopoverTrigger>
        <PopoverContent aria-label="Small" className="w-44">
          Small trigger.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger size="icon" aria-label="Details">
          <Icon name="info" />
        </PopoverTrigger>
        <PopoverContent aria-label="Details" className="w-44">
          Icon trigger.
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger disabled>Disabled</PopoverTrigger>
        <PopoverContent aria-label="Disabled">Never opens.</PopoverContent>
      </Popover>
    </>
  );
}
