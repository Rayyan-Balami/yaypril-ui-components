import { Toggle, ToggleGroup } from "@/components/ui/toggle";

export function ToggleJoinedDemo() {
  return (
    <ToggleGroup
      variant="outline"
      spacing={0}
      defaultValue={["week"]}
      deselectable={false}
      aria-label="Period"
    >
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
      <Toggle value="month">Month</Toggle>
    </ToggleGroup>
  );
}
