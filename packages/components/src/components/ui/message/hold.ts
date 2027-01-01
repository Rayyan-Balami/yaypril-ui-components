import { bindHold } from "@ui-sdk/core";

/** The buttons and links in MessageActions, without those in a closed popup. */
const buttonsIn = (actions: Element) =>
  [...actions.querySelectorAll<HTMLElement>("button, a[href]")].filter(
    (button) => !button.closest("[hidden]"),
  );

/** A press on the box itself, and not on a reaction, an action or what one opened. */
const isWords = (target: EventTarget | null) =>
  target instanceof Element &&
  !target.closest("[data-slot=message-reactions], [data-slot=message-actions]");

/** The items of the menu that takes the place of the buttons, each with the name and the icon of its button. */
export const menuItemsOf = (buttons: HTMLElement[]) =>
  buttons.map((button) => ({
    label: button.ariaLabel ?? button.textContent?.trim() ?? "",
    icon: button.querySelector("svg"),
    disabled: button.matches(":disabled"),
  }));

/**
 * Lets the reader hold a message, `box`, to reach the buttons in `actions` where there is no mouse or
 * no room for them. Several open as a menu, and one is pressed at once. Returns what undoes it.
 */
export function holdForActions(
  box: HTMLElement,
  actions: HTMLElement,
  on: {
    /** The screen has no room for buttons beside a message. */
    isSmall: () => boolean;
    /** Show these as a menu at the message. */
    onMenu: (buttons: HTMLElement[]) => void;
    /** Open what the only button opens, at the message. False when it opens nothing. */
    onOpen: (button: HTMLElement) => boolean;
  },
) {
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
        (on.isSmall() ||
          input !== "mouse" ||
          matchMedia("(pointer: coarse)").matches) &&
        buttonsIn(actions).length > 0
      );
    },
    onHold: ({ input }) => {
      const buttons = buttonsIn(actions);
      actions.setAttribute("data-held", "");
      // A menu of one would only be in the way.
      if (buttons.length > 1) return on.onMenu(buttons);
      if (on.onOpen(buttons[0])) return;
      // Browsers let a finger copy or open a tab only once it is up.
      if (input === "touch") waiting = buttons[0];
      else buttons[0].click();
    },
    onEnd: ({ held, canceled, input }) => {
      letGo = held && !canceled && input === "touch";
    },
  });
  const release = (event: TouchEvent) => {
    if (!letGo) return;
    letGo = false;
    // It is not a tap: that would move the focus to a link in the message, and close what opened.
    event.preventDefault();
    const button = waiting;
    // After the hold has dropped the click of its own press.
    if (button) setTimeout(() => button.click());
  };
  box.addEventListener("touchend", release);
  // The focus comes back to a button here when a popup closes, which only shows them to a keyboard.
  const onKey = () => actions.removeAttribute("data-held");
  actions.addEventListener("keyup", onKey);
  return () => {
    box.removeEventListener("touchend", release);
    actions.removeEventListener("keyup", onKey);
    stopHold();
  };
}
