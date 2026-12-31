/** Adding a component outside Astro: a prompt that the project's coding agent follows. */
import { spawnSync } from "node:child_process";
import { DOCS, PROMPTS } from "./links.mjs";

/** Where a component's prompt is, for an agent that can open links. */
export const promptUrl = (name, framework, base = PROMPTS) =>
  `${base}/${framework}/${name}.md`;

/** The prompts for the named components, as one text. */
export async function prompts(names, framework, base = PROMPTS) {
  const texts = await Promise.all(
    names.map(async (name) => {
      const answer = await fetch(promptUrl(name, framework, base)).catch(
        () => null,
      );
      if (!answer?.ok)
        throw new Error(
          `Could not get the prompt for ${name}. It is also on ${DOCS}/${name}`,
        );
      return (await answer.text()).trim();
    }),
  );
  return texts.join("\n\n---\n\n");
}

const CLIPBOARDS = {
  darwin: [["pbcopy"]],
  win32: [["clip"]],
  linux: [["wl-copy"], ["xclip", "-selection", "clipboard"]],
};

/** Put text on the clipboard. False when there is none to put it on. */
export const copyText = (text) =>
  (CLIPBOARDS[process.platform] ?? []).some(
    ([command, ...args]) =>
      spawnSync(command, args, {
        input: text,
        stdio: ["pipe", "ignore", "ignore"],
      }).status === 0,
  );
