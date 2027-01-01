"use client";

import {
  mergeProps,
  type RenderProp,
  renderElement,
} from "@ui-sdk/react/primitive";
import {
  type ComponentProps,
  createContext,
  type RefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import { EmojiPicker } from "@/components/ui/emoji-picker";
import { Icon } from "@/components/ui/icon";
import { Menu, MenuContent, MenuItem } from "@/components/ui/menu";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useBreakpoint } from "@/hooks/react/use-breakpoint";
import { cn } from "@/lib/ui/utils";
import { holdForActions, menuItemsOf } from "./hold";
import { MESSAGE_EMOJIS } from "./reactions";
import {
  type MessageAlign,
  type MessageBubbleVariant,
  messageActionsClass,
  messageAvatarClass,
  messageBubbleVariants,
  messageClass,
  messageContentClass,
  messageFooterClass,
  messageGroupClass,
  messageHeaderClass,
  messagePickerClass,
  messageReactionClass,
  messageReactionsClass,
} from "./variants";

/** The side of the message. What opens from it lines up there. */
const AlignContext = createContext<MessageAlign>("start");

/** What the parts of a bubble share: its box, and the button of its picker, and how its reactions take an emoji from that. */
const BubbleContext = createContext<{
  box: RefObject<HTMLElement | null>;
  picker: RefObject<HTMLButtonElement | null>;
  react: RefObject<((emoji: string) => void) | null>;
}>({
  box: { current: null },
  picker: { current: null },
  react: { current: null },
});

/** One message of a chat: who sent it, what they said, and how people reacted. */
function Message({
  align = "start",
  className,
  ...props
}: ComponentProps<"div"> & {
  /** The side it sits on: "start" for other people, "end" for the reader. Defaults to "start". */
  align?: MessageAlign;
}) {
  return (
    <AlignContext value={align}>
      <div
        data-slot="message"
        data-align={align}
        className={cn(messageClass, className)}
        {...props}
      />
    </AlignContext>
  );
}

/** Messages one person sent in a row. */
function MessageGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="message-group"
      className={cn(messageGroupClass, className)}
      {...props}
    />
  );
}

/** Holds an `Avatar`, level with the bubble. Empty, it keeps the width of one. */
function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(messageAvatarClass, className)}
      {...props}
    />
  );
}

/** Holds the header, the bubble and the footer. */
function MessageContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="message-content"
      className={cn(messageContentClass, className)}
      {...props}
    />
  );
}

/** Who sent it. */
function MessageHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="message-header"
      className={cn(messageHeaderClass, className)}
      {...props}
    />
  );
}

/** The time, or buttons that always show. */
function MessageFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="message-footer"
      className={cn(messageFooterClass, className)}
      {...props}
    />
  );
}

/** The box around the words, with the reactions and actions that belong to it. */
function MessageBubble({
  variant = "default",
  render,
  className,
  ...props
}: ComponentProps<"div"> & {
  /** Colours. "default" fills the reader's own and mutes those of other people. "ghost" has no box and takes the whole width. */
  variant?: MessageBubbleVariant;
  /** Another element to be, such as `<a href="/trips" />` or `<button type="button" />`. It cannot hold reactions or actions then. */
  render?: RenderProp;
}) {
  const box = useRef<HTMLElement>(null);
  const picker = useRef<HTMLButtonElement>(null);
  const react = useRef<((emoji: string) => void) | null>(null);
  const parts = useMemo(() => ({ box, picker, react }), []);
  return (
    <BubbleContext value={parts}>
      {renderElement(
        "div",
        mergeProps(
          {
            ref: box,
            "data-slot": "message-bubble",
            "data-variant": variant,
            className: cn(
              messageBubbleVariants({ variant, pressable: Boolean(render) }),
              className,
            ),
          },
          props,
        ),
        render,
      )}
    </BubbleContext>
  );
}

/** An emoji, and how many people gave it. */
type MessageReactionValue = {
  emoji: string;
  /** With the reader. */
  count: number;
  /** The reader is one of them. */
  pressed?: boolean;
};

/** The reactions with one more or one less of the reader's own. One nobody gives any more goes. */
function withReaction(
  value: MessageReactionValue[],
  emoji: string,
  multiple: boolean,
) {
  const pressed = !value.some((each) => each.emoji === emoji && each.pressed);
  const next = value.map((each) => {
    if (each.emoji === emoji)
      return { ...each, count: each.count + (pressed ? 1 : -1), pressed };
    return pressed && !multiple && each.pressed
      ? { ...each, count: each.count - 1, pressed: false }
      : each;
  });
  if (pressed && !value.some((each) => each.emoji === emoji))
    next.push({ emoji, count: 1, pressed });
  return { pressed, next: next.filter((each) => each.count > 0) };
}

/** The reactions people gave. Pressing one adds the reader, or takes them out. Empty, it waits for the first from a `MessageReactionPicker`. */
function MessageReactions({
  value,
  defaultValue = [],
  onValueChange,
  multiple = true,
  disabled = false,
  side = "bottom",
  align = "end",
  className,
  ...props
}: Omit<ComponentProps<"div">, "children" | "defaultValue"> & {
  /** The reactions, when you keep them in your own code. */
  value?: MessageReactionValue[];
  /** The reactions to start with. */
  defaultValue?: MessageReactionValue[];
  /** Called with the new reactions when the reader gives one or takes it back, and with which. */
  onValueChange?: (
    value: MessageReactionValue[],
    reaction: { emoji: string; pressed: boolean },
  ) => void;
  /** Let the reader give several reactions. Defaults to true. With false a new one replaces the last. */
  multiple?: boolean;
  /** Only shows them: the reader cannot press one. */
  disabled?: boolean;
  /** The edge of the bubble they hang over. Defaults to "bottom". */
  side?: "top" | "bottom";
  /** The corner they sit at. Defaults to "end". */
  align?: MessageAlign;
}) {
  const { picker, react } = useContext(BubbleContext);
  const row = useRef<HTMLDivElement>(null);
  const [own, setOwn] = useState(defaultValue);
  const shown = value ?? own;
  const added = useRef(false);

  const give = (emoji: string) => {
    const { pressed, next } = withReaction(shown, emoji, multiple);
    added.current = next.length > shown.length;
    const hadFocus = row.current?.contains(document.activeElement);
    setOwn(next);
    onValueChange?.(next, { emoji, pressed });
    // The last one of a reaction takes its button with it, and the focus.
    if (hadFocus && next.length < shown.length) picker.current?.focus();
  };
  useEffect(() => {
    react.current = give;
  });
  // Under the last message of a chat a new one can be out of view.
  useEffect(() => {
    if (added.current && shown.length)
      row.current?.scrollIntoView({ block: "nearest" });
    added.current = false;
  }, [shown]);

  return (
    <div
      data-slot="message-reactions"
      data-side={side}
      data-align={align}
      hidden={shown.length === 0}
      className={cn(messageReactionsClass, className)}
      {...mergeProps({ ref: row }, props)}
    >
      {shown.map(({ emoji, count, pressed }) => (
        <MessageReaction
          key={emoji}
          emoji={emoji}
          count={count}
          pressed={pressed}
          disabled={disabled}
          onClick={() => give(emoji)}
        />
      ))}
    </div>
  );
}

/** One reaction. `MessageReactions` draws them for you. */
function MessageReaction({
  emoji,
  count = 1,
  pressed = false,
  className,
  ...props
}: Omit<ComponentProps<"button">, "children"> & {
  /** The emoji. */
  emoji: string;
  /** How many people gave it, with the reader. Defaults to 1. */
  count?: number;
  /** The reader is one of them. */
  pressed?: boolean;
}) {
  return (
    <button
      type="button"
      data-slot="message-reaction"
      aria-pressed={pressed}
      className={cn(messageReactionClass, className)}
      {...props}
    >
      <span>{emoji}</span>
      <span>{count}</span>
    </button>
  );
}

/** Buttons beside the bubble, shown while a mouse points at it. On a small or touch screen, holding the bubble shows them as a menu. */
function MessageActions({
  "aria-label": label = "Message actions",
  className,
  children,
  ...props
}: ComponentProps<"div"> & {
  /** What the menu is called that holding the bubble opens. Defaults to "Message actions". */
  "aria-label"?: string;
}) {
  const { box } = useContext(BubbleContext);
  const align = useContext(AlignContext);
  const actions = useRef<HTMLDivElement>(null);
  const [buttons, setButtons] = useState<HTMLElement[]>([]);
  const [open, setOpen] = useState(false);
  const small = useBreakpoint("max-md");
  useEffect(() => {
    if (!(box.current && actions.current)) return;
    return holdForActions(box.current, actions.current, {
      isSmall: () => small,
      onMenu(found) {
        setButtons(found);
        setOpen(true);
      },
      onOpen(button) {
        const opens = button.hasAttribute("aria-haspopup");
        if (opens) button.click();
        return opens;
      },
    });
  }, [box, small]);

  return (
    <div
      data-slot="message-actions"
      className={cn(messageActionsClass, className)}
      {...mergeProps({ ref: actions }, props)}
    >
      {children}
      <Menu
        open={open}
        onOpenChange={setOpen}
        onAction={(value) => buttons[Number(value)]?.click()}
      >
        {/* It is not a new message to read out. */}
        <MenuContent
          anchor={{
            getBoundingClientRect: () =>
              box.current?.getBoundingClientRect() ?? new DOMRect(),
          }}
          align={align}
          aria-label={label}
          aria-live="off"
        >
          {menuItemsOf(buttons).map(({ label, icon, disabled }, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: two buttons can have one name
            <MenuItem key={i} value={String(i)} disabled={disabled}>
              {icon && (
                <span
                  className="contents"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: the icon of the button, as it is on the page
                  dangerouslySetInnerHTML={{ __html: icon.outerHTML }}
                />
              )}
              {label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  );
}

/** A button that opens a row of emoji, for `MessageActions`. What is picked goes to the `MessageReactions` of the bubble. */
function MessageReactionPicker({
  "aria-label": label = "Add a reaction",
  emojis = MESSAGE_EMOJIS,
  more = true,
  moreLabel = "More emoji",
  picker,
  ...props
}: Omit<ComponentProps<typeof PopoverTrigger>, "children"> & {
  /** What the button is called. Defaults to "Add a reaction". */
  "aria-label"?: string;
  /** The emoji in the first row. */
  emojis?: string[];
  /** End the row with a button that opens every emoji. Defaults to true. */
  more?: boolean;
  /** What that button is called. Defaults to "More emoji". */
  moreLabel?: string;
  /** Props of the `EmojiPicker` it opens, such as its language. */
  picker?: ComponentProps<typeof EmojiPicker>;
}) {
  const { box, picker: trigger, react } = useContext(BubbleContext);
  const align = useContext(AlignContext);
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  // Held, the buttons do not show, so it opens at the bubble.
  const anchor = {
    getBoundingClientRect: () =>
      (trigger.current?.closest("[data-held]")
        ? box.current
        : trigger.current
      )?.getBoundingClientRect() ?? new DOMRect(),
  };
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setAll(false);
      }}
    >
      <PopoverTrigger
        variant="ghost"
        size="icon"
        aria-label={label}
        {...mergeProps({ ref: trigger }, props)}
      >
        <Icon name="emoji" />
      </PopoverTrigger>
      {/* Opening it in a chat is not a new message to read out. */}
      <PopoverContent
        anchor={anchor}
        align={align}
        aria-live="off"
        aria-label={label}
        className={cn(messagePickerClass, all && "p-0")}
      >
        {all ? (
          <EmojiPicker
            autoFocus
            {...picker}
            onEmojiClick={(detail) => {
              if (detail.unicode) react.current?.(detail.unicode);
              setOpen(false);
              picker?.onEmojiClick?.(detail);
            }}
          />
        ) : (
          <div data-slot="message-reaction-row" className="flex flex-wrap">
            {emojis.map((emoji) => (
              <PopoverClose
                key={emoji}
                size="icon-sm"
                onClick={() => react.current?.(emoji)}
              >
                {emoji}
              </PopoverClose>
            ))}
            {more && (
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={moreLabel}
                onClick={() => setAll(true)}
              >
                <Icon name="plus" />
              </Button>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

export {
  Message,
  MessageActions,
  MessageAvatar,
  MessageBubble,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
  MessageReaction,
  MessageReactionPicker,
  MessageReactions,
  type MessageReactionValue,
};
