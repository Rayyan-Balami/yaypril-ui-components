import { Icon, type IconName, icons } from "@/components/ui/icon";

const names = Object.keys(icons) as IconName[];

export function IconAllDemo() {
  return (
    <ul className="grid w-full grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-2">
      {names.map((name) => (
        <li
          key={name}
          className="flex flex-col items-center gap-2 rounded-md border p-3"
        >
          <Icon name={name} className="size-5" />
          <span className="font-mono text-center text-xs text-muted-foreground">
            {name}
          </span>
        </li>
      ))}
    </ul>
  );
}
