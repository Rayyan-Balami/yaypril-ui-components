import { Kbd, KbdGroup } from "@/components/ui/kbd";

export function KbdListenDemo() {
  return (
    <>
      <KbdGroup>
        <Kbd listen>Shift</Kbd>
        <Kbd listen>A</Kbd>
      </KbdGroup>
      <Kbd listen="Escape">Close</Kbd>
    </>
  );
}
