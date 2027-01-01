import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function KbdDemo() {
  return (
    <>
      <KbdGroup>
        <Kbd listen aria-label="Command">
          ⌘
        </Kbd>
        <Kbd listen>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd listen>Shift</Kbd>
        <Kbd listen>Tab</Kbd>
      </KbdGroup>
      <Kbd listen>Esc</Kbd>
    </>
  );
}
