import {
  bindHold,
  definePrimitive,
  dispatch,
  elements,
  type PrimitiveContext,
} from "@ui-sdk/core";
import { createParts, wrappedButton, wrappedChild } from "@ui-sdk/web";
// Scripts inside a template do not run, so what the picker keeps in one is loaded here.
import "@ui-sdk/web/button";
import "@ui-sdk/web/menu";
import "@ui-sdk/web/popover";
import "@/components/ui/emoji-picker/emoji-picker";
import type { EmojiPicker } from "@/components/ui/emoji-picker/emoji-picker";
import { useBreakpoint } from "@/hooks/ui/use-breakpoint";

type MessageOptions = {
  /** Fired as `react` when the reader adds or takes back a reaction. Cancel it to refuse. */
  onReact?: (reaction: { emoji: string; pressed: boolean }) => void;
};

type MessageState = {
  /** The picker shows every emoji, and not its first row. */
  more: boolean;
};

const isPressed = (reaction: Element) =>
  reaction.hasAttribute("pressed") &&
  reaction.getAttribute("pressed") !== "false";

const countOf = (reaction: Element) => Number(reaction.getAttribute("count"));

/** Write a reaction's emoji and count, which are in its attributes, so they last when the message is moved or copied. */
function write(reaction: HTMLElement) {
  for (const name of ["emoji", "count"]) {
    const text = reaction.querySelector(`[data-part="${name}"]`);
    if (text) text.textContent = reaction.getAttribute(name);
  }
}

/** The screen has no room for buttons beside a bubble. One for the page, as a chat has many messages. */
let small: ReturnType<typeof useBreakpoint> | undefined;
const isSmall = () => {
  small ??= useBreakpoint("max-md");
  return small.matches;
};

/** The buttons and links in MessageActions, without those in a closed popup. */
const buttonsIn = (actions: Element) =>
  [...actions.querySelectorAll<HTMLElement>("button, a[href]")].filter(
    (button) => !button.closest("[hidden]"),
  );

/** A press on the box itself, and not on a reaction, an action or what one opened. */
const isWords = (target: EventTarget | null) =>
  target instanceof Element &&
  !target.closest("yp-message-reactions, yp-message-actions");

/** The menu or popover a button in MessageActions opens. */
function popupOf(button: HTMLElement, actions: Element) {
  const popup = button.closest<
    HTMLElementTagNameMap["ui-menu"] | HTMLElementTagNameMap["ui-popover"]
  >("ui-menu, ui-popover");
  return popup && actions.contains(popup) ? popup : undefined;
}

/** Where a popup lines up: the side the message is on. */
const alignOf = (el: Element) =>
  el.closest("yp-message")?.getAttribute("data-align") ?? "start";

/** Show the buttons as a menu at the bubble. Choosing an item presses its button. */
function openMenu(actions: Element, buttons: HTMLElement[], box: HTMLElement) {
  const menu = actions
    .querySelector<HTMLTemplateElement>(':scope > template[data-part="menu"]')
    ?.content.querySelector("ui-menu")
    ?.cloneNode(true) as HTMLElementTagNameMap["ui-menu"] | undefined;
  const item = menu?.querySelector("ui-menu-item");
  if (!(menu && item)) return;
  item.replaceWith(
    ...buttons.map((button, i) => {
      const made = item.cloneNode() as HTMLElement;
      const icon = button.querySelector("svg")?.cloneNode(true);
      if (icon) made.append(icon);
      made.append(button.ariaLabel ?? button.textContent?.trim() ?? "");
      made.setAttribute("value", String(i));
      made.toggleAttribute("disabled", button.matches(":disabled"));
      return made;
    }),
  );
  menu.addEventListener("action", (event) => {
    const button = buttons[Number(event.detail.value)];
    if (!button) return;
    const popup = popupOf(button, actions);
    if (popup) popup.api.open({ anchor: box });
    else button.click();
  });
  menu.addEventListener("openchangecomplete", () => {
    if (!menu.api.isOpen()) setTimeout(() => menu.remove());
  });
  menu
    .querySelector("ui-menu-content")
    ?.setAttribute("align", alignOf(actions));
  box.after(menu);
  // Once its parts are ready.
  requestAnimationFrame(() => menu.api.open({ anchor: box }));
}

function api(context: PrimitiveContext<MessageOptions, MessageState, string>) {
  const bubbleOf = () => elements(context, "bubble")[0]?.el;
  const find = (emoji: string) =>
    [...(bubbleOf()?.querySelectorAll("yp-message-reaction") ?? [])].find(
      (el) => el.getAttribute("emoji") === emoji,
    );
  /** A new part, from the template the picker keeps for it. */
  const make = (part: string) =>
    bubbleOf()
      ?.querySelector<HTMLTemplateElement>(`template[data-part="${part}"]`)
      ?.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined;

  /** Show how many people gave a reaction, such as when someone else does. With 0 it goes. */
  function setReaction(emoji: string, count: number, pressed?: boolean) {
    const bubble = bubbleOf();
    const shown = find(emoji);
    const reaction = shown ?? make("reaction");
    const row =
      bubble?.querySelector<HTMLElement>("yp-message-reactions") ??
      make("reactions");
    // Without a picker there is nothing to make a new one from.
    if (!(bubble && reaction && row)) return;
    if (count > 0) {
      reaction.setAttribute("emoji", emoji);
      reaction.setAttribute("count", String(count));
      reaction.toggleAttribute("pressed", pressed ?? isPressed(reaction));
      if (!shown) row.append(reaction);
      if (!bubble.contains(row)) bubble.append(row);
    } else reaction.remove();
    row.hidden = !row.querySelector("yp-message-reaction");
    // Under the last message of a chat it can be out of view.
    if (pressed && !shown) row.scrollIntoView({ block: "nearest" });
  }

  return {
    setReaction,
    /** Give a reaction, or take it back. One replaces the other, when `multiple` is off. */
    react(emoji: string, event?: Event) {
      const bubble = bubbleOf();
      const shown = find(emoji);
      if (!bubble || !(shown ?? make("reaction"))) return;
      const pressed = !(shown && isPressed(shown));
      const value = { emoji, pressed };
      if (dispatch(context, "onReact", value, { reason: "press", event }))
        return;

      const hadFocus = shown?.contains(document.activeElement);
      if (
        pressed &&
        bubble.querySelector('yp-message-reactions[multiple="false"]')
      )
        for (const other of bubble.querySelectorAll("yp-message-reaction"))
          if (isPressed(other))
            setReaction(
              other.getAttribute("emoji") ?? "",
              countOf(other) - 1,
              false,
            );
      setReaction(
        emoji,
        (shown ? countOf(shown) : 0) + (pressed ? 1 : -1),
        pressed,
      );
      // The last one of a reaction takes its button with it, and the focus.
      if (hadFocus && !shown?.isConnected)
        bubble
          .querySelector<HTMLElement>("yp-message-reaction-picker button")
          ?.focus();
    },
  };
}

/** One message of a chat: who sent it, what they said, and how people reacted. */
const message = definePrimitive({
  name: "message",
  options: { onReact: "callback" },
  state: (_options: MessageOptions): MessageState => ({ more: false }),
  api,
  slots: (slot) => ({
    root: slot({}),
    avatar: slot({}),
    content: slot({}),
    header: slot({}),
    footer: slot({}),
    bubble: slot({}),
    reactions: slot({}),
    reaction: slot<{ emoji: string; count?: string; pressed?: boolean }>({
      // The page can change the count too, and `write` shows it.
      props: { emoji: "string", count: "string", pressed: "boolean" },
      attrs: (_state, { props }) => ({
        "aria-pressed": String(props.pressed ?? false),
      }),
      press: ({ api, props }, event) => api.react(props.emoji, event),
    }),
    actions: slot({
      bind: (el) => {
        const box = el.closest<HTMLElement>('[data-slot="message-bubble"]');
        if (!box) return;
        // Set while a finger is letting go of a hold, with the button that waits for it.
        let letGo = false;
        let waiting: HTMLElement | undefined;
        const stopHold = bindHold(box, {
          keys: [],
          // A mouse with the room for it has the buttons themselves, as in the classes.
          onPress: ({ event, input }) => {
            letGo = false;
            waiting = undefined;
            return (
              isWords(event.target) &&
              (isSmall() ||
                input !== "mouse" ||
                matchMedia("(pointer: coarse)").matches) &&
              buttonsIn(el).length > 0
            );
          },
          onHold: ({ input }) => {
            const buttons = buttonsIn(el);
            el.setAttribute("data-held", "");
            // A menu of one would only be in the way.
            if (buttons.length > 1) return openMenu(el, buttons, box);
            const popup = popupOf(buttons[0], el);
            if (popup) popup.api.open({ anchor: box });
            // Browsers let a finger copy or open a tab only once it is up.
            else if (input === "touch") waiting = buttons[0];
            else buttons[0].click();
          },
          onEnd: ({ held, canceled, input }) => {
            letGo = held && !canceled && input === "touch";
          },
        });
        const release = (event: TouchEvent) => {
          if (!letGo) return;
          letGo = false;
          // It is not a tap: that would move the focus to a link in the bubble, and close what opened.
          event.preventDefault();
          const button = waiting;
          // After the hold has dropped the click of its own press.
          if (button) setTimeout(() => button.click());
        };
        box.addEventListener("touchend", release);
        // The focus comes back to a button here when a popup closes, which only shows them to a keyboard.
        const onKey = () => el.removeAttribute("data-held");
        el.addEventListener("keyup", onKey);
        return () => {
          box.removeEventListener("touchend", release);
          el.removeEventListener("keyup", onKey);
          stopHold();
        };
      },
    }),
    "reaction-picker": slot({
      bind: (el, { api, store }) => {
        const popover = el.querySelector("ui-popover");
        const content = popover?.querySelector("ui-popover-content");
        const choices =
          content?.querySelector<HTMLTemplateElement>(":scope > template");
        if (!(popover && content && choices)) return;
        content.setAttribute("align", alignOf(el));
        const pick = (event: Event) => {
          const { unicode } = (event as CustomEvent<{ unicode?: string }>)
            .detail;
          if (unicode) api.react(unicode, event);
          popover.api.close();
        };
        // A chat has many bubbles, so the choices are in the page only while they show.
        const fill = (event: Event) => {
          if (!(event as CustomEvent<{ value: boolean }>).detail.value) return;
          store.set({ more: false });
          const shown = choices.content.cloneNode(true) as DocumentFragment;
          const option = shown.querySelector("yp-message-reaction-option");
          const emojis = el.getAttribute("emojis")?.split(" ") ?? [];
          option?.replaceWith(
            ...emojis.map((emoji) => {
              const made = option.cloneNode(true) as Element;
              made.setAttribute("emoji", emoji);
              const button = made.querySelector("button");
              if (button) button.textContent = emoji;
              return made;
            }),
          );
          content.replaceChildren(choices, shown);
        };
        // Without motion it closes in the middle of the press, which has to reach the choice first.
        const empty = () =>
          setTimeout(() => {
            if (!popover.api.isOpen()) content.replaceChildren(choices);
          });
        el.addEventListener("emoji-click", pick);
        popover.addEventListener("openchange", fill);
        popover.addEventListener("openchangecomplete", empty);
        return () => {
          el.removeEventListener("emoji-click", pick);
          popover.removeEventListener("openchange", fill);
          popover.removeEventListener("openchangecomplete", empty);
        };
      },
    }),
    "reaction-row": slot({
      attrs: (state) => ({ hidden: state.more ? "" : undefined }),
    }),
    "reaction-more": slot({
      press: ({ store }) => store.set({ more: true }),
    }),
    "reaction-all": slot({
      attrs: (state) => ({ hidden: state.more ? undefined : "" }),
      bind: (el, { store }) => {
        // The button that opened it is gone, and searching comes first.
        let { more } = store.get();
        return store.subscribe(() => {
          if (store.get().more === more) return;
          more = store.get().more;
          if (more)
            el.querySelector<EmojiPicker>("yp-emoji-picker")?.api.focus();
        });
      },
    }),
    "reaction-option": slot<{ emoji: string }>({
      props: { emoji: "string" },
      press: ({ api, props }, event) => api.react(props.emoji, event),
    }),
  }),
});

createParts(message, {
  root: { tag: "yp-message", api: ["react", "setReaction"] },
  avatar: "yp-message-avatar",
  content: "yp-message-content",
  header: "yp-message-header",
  footer: "yp-message-footer",
  bubble: {
    tag: "yp-message-bubble",
    target: wrappedChild('[data-slot="message-bubble"]'),
    display: "contents",
  },
  reactions: "yp-message-reactions",
  reaction: {
    tag: "yp-message-reaction",
    target: wrappedChild("button"),
    display: "contents",
    render: write,
    changed: write,
  },
  actions: "yp-message-actions",
  "reaction-picker": "yp-message-reaction-picker",
  "reaction-row": "yp-message-reaction-row",
  "reaction-more": {
    tag: "yp-message-reaction-more",
    target: wrappedButton,
    display: "contents",
  },
  "reaction-all": "yp-message-reaction-all",
  "reaction-option": {
    tag: "yp-message-reaction-option",
    target: wrappedButton,
    display: "contents",
  },
});

/** Messages one person sent in a row. */
const messageGroup = definePrimitive({
  name: "message-group",
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({ root: slot({}) }),
});

createParts(messageGroup, { root: "yp-message-group" });
