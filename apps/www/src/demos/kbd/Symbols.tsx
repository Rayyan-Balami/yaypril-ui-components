import { Kbd } from "@/components/ui/kbd";

export function KbdSymbolsDemo() {
  return (
    <>
      <Kbd listen aria-label="Command">
        ⌘
      </Kbd>
      <Kbd listen aria-label="Option">
        ⌥
      </Kbd>
      <Kbd listen aria-label="Shift">
        ⇧
      </Kbd>
      <Kbd listen aria-label="Enter">
        ↵
      </Kbd>
      <Kbd listen aria-label="Up arrow">
        ↑
      </Kbd>
      <Kbd listen aria-label="Down arrow">
        ↓
      </Kbd>
    </>
  );
}
