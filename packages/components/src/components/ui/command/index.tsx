"use client";

import {
  CommandEmpty as CommandEmptyPrimitive,
  CommandGroupLabel as CommandGroupLabelPrimitive,
  CommandGroup as CommandGroupPrimitive,
  CommandInput as CommandInputPrimitive,
  CommandItemIcon as CommandItemIconPrimitive,
  CommandItem as CommandItemPrimitive,
  CommandItemText as CommandItemTextPrimitive,
  CommandList as CommandListPrimitive,
  CommandPage,
  Command as CommandPrimitive,
  CommandSeparator as CommandSeparatorPrimitive,
  CommandShortcut as CommandShortcutPrimitive,
  CommandStatus as CommandStatusPrimitive,
} from "@ui-sdk/react/command";
import type { ComponentProps, ReactNode } from "react";
import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { inputGroupControlClass } from "@/components/ui/input-group/variants";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import {
  listGroupLabelClass,
  listItemTextClass,
  listItemVariants,
  listScrollerClass,
  listSeparatorClass,
  listStackClass,
  listStatusSpinnerClass,
  listStatusTextClass,
  listStatusVariants,
  passwordManagerIgnore,
} from "@/lib/ui/popup";
import { cn } from "@/lib/ui/utils";
import {
  commandClass,
  commandDialogClass,
  commandEmptyClass,
  commandFooterClass,
  commandGroupLabelClass,
  commandHintClass,
  commandInputClass,
  commandItemClass,
  commandItemIconClass,
  commandListClass,
  commandSearchClass,
  commandShortcutClass,
} from "./variants";

/** A search field over a list of commands. */
function Command({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive> & { className?: string }) {
  return (
    <CommandPrimitive {...props} className={cn(commandClass, className)} />
  );
}

/** A `DialogContent` for a `Command`, near the top of the screen. */
function CommandDialogContent({
  title = "Command menu",
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof DialogContent>, "title"> & {
  className?: string;
  children?: ReactNode;
  /** Names the dialog for screen readers. Defaults to "Command menu". */
  title?: string;
}) {
  return (
    <DialogContent {...props} className={cn(commandDialogClass, className)}>
      <DialogTitle className="sr-only">{title}</DialogTitle>
      {children}
    </DialogContent>
  );
}

/** The search field. What you put in it goes after the text. */
function CommandInput({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandInputPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <InputGroup className={commandSearchClass}>
      <InputGroupAddon>
        <Icon name="search" />
      </InputGroupAddon>
      <CommandInputPrimitive
        {...passwordManagerIgnore}
        {...props}
        className={cn(inputGroupControlClass, commandInputClass, className)}
      />
      {children && (
        <InputGroupAddon align="inline-end">{children}</InputGroupAddon>
      )}
    </InputGroup>
  );
}

/** The commands. It scrolls when they do not fit. */
function CommandList({
  className,
  ...props
}: ComponentProps<typeof CommandListPrimitive> & { className?: string }) {
  return (
    <CommandListPrimitive
      {...props}
      className={cn(listScrollerClass, commandListClass, className)}
    />
  );
}

/** A command. Pass a link to `render` to make it one. */
function CommandItem({
  className,
  ...props
}: ComponentProps<typeof CommandItemPrimitive> & { className?: string }) {
  return (
    <CommandItemPrimitive
      {...props}
      className={cn(listItemVariants(), commandItemClass, className)}
    />
  );
}

/** An icon before the text. */
function CommandItemIcon({
  className,
  ...props
}: ComponentProps<typeof CommandItemIconPrimitive> & { className?: string }) {
  return (
    <CommandItemIconPrimitive
      {...props}
      className={cn(commandItemIconClass, className)}
    />
  );
}

/** The text of a command. What the search matches in it is bold, if it is plain text. */
function CommandItemText({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandItemTextPrimitive> & { className?: string }) {
  return (
    <CommandItemTextPrimitive
      {...props}
      className={cn(listItemTextClass, className)}
    >
      {typeof children === "string" || typeof children === "function"
        ? children
        : () => children}
    </CommandItemTextPrimitive>
  );
}

/** The keys of the command, from its `shortcut`. */
function CommandShortcut({
  className,
  ...props
}: ComponentProps<typeof CommandShortcutPrimitive> & { className?: string }) {
  return (
    <CommandShortcutPrimitive
      {...props}
      className={cn(commandShortcutClass, className)}
    />
  );
}

/** Holds commands that belong together. It hides when none match. */
function CommandGroup({
  className,
  ...props
}: ComponentProps<typeof CommandGroupPrimitive> & { className?: string }) {
  return (
    <CommandGroupPrimitive
      {...props}
      className={cn(listStackClass, className)}
    />
  );
}

/** Names a group. */
function CommandGroupLabel({
  className,
  ...props
}: ComponentProps<typeof CommandGroupLabelPrimitive> & { className?: string }) {
  return (
    <CommandGroupLabelPrimitive
      {...props}
      className={cn(listGroupLabelClass, commandGroupLabelClass, className)}
    />
  );
}

/** A line between commands. */
function CommandSeparator({
  className,
  ...props
}: ComponentProps<typeof CommandSeparatorPrimitive> & { className?: string }) {
  return (
    <CommandSeparatorPrimitive
      {...props}
      className={cn(listSeparatorClass, className)}
    />
  );
}

/** A spinner while `status` is "loading", then its children. */
function CommandStatus({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandStatusPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CommandStatusPrimitive
      {...props}
      className={cn(listStatusVariants({ alone: children == null }), className)}
    >
      <Spinner className={listStatusSpinnerClass} />
      <span className={listStatusTextClass}>{children}</span>
    </CommandStatusPrimitive>
  );
}

/** What it says when nothing matches. */
function CommandEmpty({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandEmptyPrimitive> & {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <CommandEmptyPrimitive
      {...props}
      className={cn(commandEmptyClass, className)}
    >
      {children ?? "No results found."}
    </CommandEmptyPrimitive>
  );
}

/** A strip under the list, with the keys that work there. Hidden on touch screens, which have none. */
function CommandFooter({
  className,
  children,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      className={cn(commandFooterClass, className)}
      {...props}
    >
      {children ?? (
        <>
          <span className={commandHintClass}>
            <Kbd size="sm" aria-label="Arrow up">
              ↑
            </Kbd>
            <Kbd size="sm" aria-label="Arrow down">
              ↓
            </Kbd>
            to move
          </span>
          <span className={commandHintClass}>
            <Kbd size="sm" aria-label="Enter">
              ↵
            </Kbd>{" "}
            to open
          </span>
          <span className={commandHintClass}>
            <Kbd size="sm">Esc</Kbd> to close
          </span>
        </>
      )}
    </div>
  );
}

export {
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandPage,
  CommandSeparator,
  CommandShortcut,
  CommandStatus,
};
