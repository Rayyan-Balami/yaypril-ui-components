/** What `add` asks in the terminal: which components, and whether to replace one. */
import { emitKeypressEvents } from "node:readline";
import { createInterface } from "node:readline/promises";
import { styleText } from "node:util";

const ROWS = 10;

/** The items whose name or title has the text typed so far. */
export const matching = ({ items, query }) =>
  items.filter(({ name, title }) =>
    `${name} ${title}`.toLowerCase().includes(query),
  );

export const start = (items) => ({ items, query: "", at: 0, chosen: [] });

/** The list after one key. `result` is set once it is over: the names, or none if it was left. */
export function step(state, { name, ctrl, sequence = "" }) {
  const shown = matching(state);
  const { at, chosen, query } = state;
  const current = shown[at]?.name;
  if (ctrl && name === "c") return { ...state, result: [] };
  if (name === "up" || name === "down") {
    const move = name === "up" ? shown.length - 1 : 1;
    return { ...state, at: shown.length ? (at + move) % shown.length : 0 };
  }
  if (name === "return")
    // Nothing ticked: the row you are on is the one you want.
    return chosen.length || current
      ? { ...state, result: chosen.length ? chosen : [current] }
      : state;
  if (name === "space" && current)
    return {
      ...state,
      chosen: chosen.includes(current)
        ? chosen.filter((each) => each !== current)
        : [...chosen, current],
    };
  if (name === "escape")
    return query ? { ...state, query: "", at: 0 } : { ...state, result: [] };
  if (name === "backspace")
    return { ...state, query: query.slice(0, -1), at: 0 };
  if (!ctrl && /^[\w-]$/.test(sequence))
    return { ...state, query: query + sequence.toLowerCase(), at: 0 };
  return state;
}

/** The list as lines of text, none wider than `columns`. */
export function view(state, columns = 80) {
  const shown = matching(state);
  const { at, chosen, query } = state;
  const top = Math.max(0, at - ROWS + 1);
  const rows = shown.slice(top, top + ROWS).map((item, i) => {
    const text =
      `${top + i === at ? ">" : " "} ${chosen.includes(item.name) ? "[x]" : "[ ]"} ${item.name.padEnd(16)}${item.description}`.slice(
        0,
        columns - 1,
      );
    return top + i === at ? styleText("bold", text) : text;
  });
  return [
    `Which components? ${query || styleText("dim", "type to search")}`,
    ...(rows.length ? rows : ["  Nothing has that name."]),
    styleText(
      "dim",
      `${chosen.length} chosen. Space chooses, Enter adds, Esc leaves.`.slice(
        0,
        columns - 1,
      ),
    ),
  ];
}

/** Show the list until it is answered. */
export function pick(
  items,
  { input = process.stdin, out = process.stdout } = {},
) {
  return new Promise((resolve) => {
    let state = start(items);
    let drawn = 0;
    const draw = () => {
      const lines = view(state, out.columns);
      // Back to the first line, then clear what is below it.
      out.write(`${drawn ? `\x1b[${drawn}A` : ""}\x1b[J${lines.join("\n")}\n`);
      drawn = lines.length;
    };
    const press = (_, key) => {
      state = step(state, key);
      draw();
      if (!state.result) return;
      input.off("keypress", press);
      input.setRawMode(false);
      input.pause();
      resolve(state.result);
    };
    emitKeypressEvents(input);
    input.setRawMode(true);
    input.on("keypress", press);
    input.resume();
    draw();
  });
}

/** Ask a yes or no question. Anything but yes is no. */
export async function confirm(question) {
  const input = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await input.question(`${question} (y/N) `);
  input.close();
  return /^y(es)?$/i.test(answer.trim());
}
