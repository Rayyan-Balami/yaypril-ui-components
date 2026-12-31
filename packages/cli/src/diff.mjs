/** Comparing the project's copy of a component with the latest one. */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { diff, styleText } from "node:util";

/** Unchanged lines shown around a change. */
const AROUND = 3;
/** How Node marks a line that only the first text has. */
const [[MINE]] = diff(["a"], ["b"]).filter(([, text]) => text === "a");

// Git on Windows may have changed the line ends, which is not an edit.
const linesOf = (text) => text.replaceAll("\r\n", "\n").split("\n");

/** An item's files that differ from the project's, or null when the project does not have it. */
export function changes(item, project) {
  const files = item.files.map(({ path, content }) => {
    const file = join(project, "src", path);
    const mine = existsSync(file) ? linesOf(readFileSync(file, "utf8")) : null;
    return { path, mine, latest: linesOf(content) };
  });
  if (files.every(({ mine }) => !mine)) return null;
  return files.filter(
    ({ mine, latest }) => mine?.join("\n") !== latest.join("\n"),
  );
}

/** What it takes to get from the first lines to the second, with a little of what is around it. */
export function lines(mine, latest) {
  const all = diff(mine, latest);
  const near = new Set(
    all.flatMap(([kind], i) =>
      kind
        ? Array.from({ length: AROUND * 2 + 1 }, (_, n) => i - AROUND + n)
        : [],
    ),
  );
  const out = [];
  all.forEach(([kind, text], i) => {
    if (!near.has(i)) return;
    if (i && !near.has(i - 1)) out.push(styleText("dim", "  ..."));
    // Going from yours to the latest, so what only yours has is taken away.
    if (kind === 0) out.push(`  ${text}`);
    else if (kind === MINE) out.push(styleText("red", `- ${text}`));
    else out.push(styleText("green", `+ ${text}`));
  });
  return out;
}
