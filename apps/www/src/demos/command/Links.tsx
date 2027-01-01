import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@/components/ui/command";

export function CommandLinksDemo() {
  return (
    <Command className="max-w-sm">
      <CommandInput aria-label="Search pages" placeholder="Search pages" />
      <CommandEmpty />
      <CommandList>
        {["button", "dialog", "tabs"].map((name) => (
          <CommandItem
            key={name}
            value={name}
            render={<a href={`/docs/components/${name}`} />}
          >
            <CommandItemText className="capitalize">{name}</CommandItemText>
          </CommandItem>
        ))}
      </CommandList>
    </Command>
  );
}
