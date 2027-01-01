import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandPage,
} from "@/components/ui/command";

export function CommandPagesDemo() {
  return (
    <Command className="max-w-sm">
      <CommandInput
        aria-label="Search settings"
        placeholder="Search settings"
      />
      <CommandEmpty />
      <CommandList>
        <CommandPage>
          <CommandItem value="theme" page="theme">
            <CommandItemText>Change theme</CommandItemText>
          </CommandItem>
          <CommandItem value="sign-out">
            <CommandItemText>Sign out</CommandItemText>
          </CommandItem>
        </CommandPage>
        <CommandPage value="theme">
          <CommandItem value="light">
            <CommandItemText>Light</CommandItemText>
          </CommandItem>
          <CommandItem value="dark">
            <CommandItemText>Dark</CommandItemText>
          </CommandItem>
          <CommandItem value="system">
            <CommandItemText>System</CommandItemText>
          </CommandItem>
        </CommandPage>
      </CommandList>
    </Command>
  );
}
