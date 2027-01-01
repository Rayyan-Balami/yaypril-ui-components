/**
 * The icon of the tab. It stands still, whatever the mascot on the page does: only its eyes change,
 * with a blink, as it feels something else now and then.
 */
import { eyesOf, type Mood, pick, random } from "./mascot";

/** Mostly like the logo. */
const FEELS: Mood[] = ["own", "own", "happy", "wink", "chill", "wide", "slash"];
/** Milliseconds its eyes are closed in a blink. */
const BLINK = 120;

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const wait = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time));

async function live(icon: HTMLLinkElement) {
  const source = await (await fetch(icon.href)).text();
  const drawing = new DOMParser().parseFromString(source, "image/svg+xml");
  const eyes = drawing.querySelector("path");
  if (!eyes) return;
  const show = (mood: Mood, open = 1) => {
    const { d, width } = eyesOf(mood);
    eyes.setAttribute("d", d);
    eyes.setAttribute("stroke-width", `${width}`);
    eyes.setAttribute(
      "transform",
      `matrix(1 0 0 ${open} 0 ${9.75 * (1 - open)})`,
    );
    const text = new XMLSerializer().serializeToString(drawing);
    icon.href = `data:image/svg+xml,${encodeURIComponent(text)}`;
  };

  let mood: Mood = "own";
  for (;;) {
    await wait(random(3000, 6000));
    if (calm.matches) continue;
    // Timers are slow in a tab in the background, so a blink there would take too long.
    if (!document.hidden) {
      show(mood, 0.1);
      await wait(BLINK);
    }
    mood = pick(FEELS);
    show(mood);
  }
}

// Safari has another icon, which it does not redraw.
const icon = document.querySelector<HTMLLinkElement>(
  "link[rel=icon][href='/favicon.svg']",
);
if (icon) void live(icon);
