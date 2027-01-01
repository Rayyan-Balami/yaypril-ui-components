import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { Icon } from "@/components/ui/icon";

export function CommandDemo() {
  return (
    <Command className="max-w-sm">
      <CommandInput aria-label="Search commands" placeholder="Type a command" />
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandList>
        <CommandGroup>
          <CommandGroupLabel>Suggestions</CommandGroupLabel>
          <CommandItem value="calendar">
            <CommandItemIcon>
              <Icon name="calendar" />
            </CommandItemIcon>
            <CommandItemText>Calendar</CommandItemText>
          </CommandItem>
          <CommandItem value="notifications" keywords={["alerts"]}>
            <CommandItemIcon>
              <Icon name="bell" />
            </CommandItemIcon>
            <CommandItemText>Notifications</CommandItemText>
          </CommandItem>
          <CommandItem value="share" disabled>
            <CommandItemIcon>
              <Icon name="share" />
            </CommandItemIcon>
            <CommandItemText>Share</CommandItemText>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup>
          <CommandGroupLabel>Settings</CommandGroupLabel>
          <CommandItem value="copy" shortcut="mod+b">
            <CommandItemIcon>
              <Icon name="copy" />
            </CommandItemIcon>
            <CommandItemText>Copy link</CommandItemText>
            <CommandShortcut />
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
