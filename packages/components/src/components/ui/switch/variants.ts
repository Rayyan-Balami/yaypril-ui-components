import { firstLineClass, hitAreaClass } from "@/lib/ui/control";
import { cn } from "@/lib/ui/utils";

/** Size of the switch. */
export type SwitchSize = "sm" | "default";

/** The track. It reads its size from `data-size`. */
export const switchClass = cn(
  "group/switch inline-flex align-middle h-5 w-10 shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-muted-foreground/75 p-px data-[size=sm]:h-4 data-[size=sm]:w-8",
  firstLineClass,
  hitAreaClass,
  // The thumb gets longer while it is pressed, and --switch-travel is how far it moves.
  "[--control-size:1.25rem] [--switch-thumb:1.5rem] [--switch-track:2.5rem] data-[size=sm]:[--control-size:1rem] data-[size=sm]:[--switch-thumb:1.125rem] data-[size=sm]:[--switch-track:2rem]",
  "[--switch-stretch:0rem] not-data-disabled:not-data-readonly:active:[--switch-stretch:0.1875rem]",
  "[--switch-travel:calc(var(--switch-track)-var(--switch-thumb)-var(--switch-stretch)-4px)]",
  "transition-[background-color] duration-200 motion-reduce:transition-none",
  // A click leaves no mark, and the keyboard shows an outline.
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid",
  "data-checked:bg-primary",
  "aria-invalid:border-destructive data-disabled:cursor-default data-disabled:opacity-40 data-readonly:cursor-default",
);

/** The pill that moves along it, like the one of a slider. */
export const switchThumbClass =
  "h-4 w-[calc(var(--switch-thumb)+var(--switch-stretch))] group-data-[size=sm]/switch:h-3 rounded-full bg-white data-checked:ms-0 transition-[translate,width,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-[background-color] data-checked:translate-x-(--switch-travel) rtl:data-checked:-translate-x-(--switch-travel) data-checked:bg-primary-foreground";
