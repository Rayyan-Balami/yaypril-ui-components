/** The prompt of each component and hook on its own, which `yaypril add` fetches where it has no files to copy. */
import type { APIRoute } from "astro";
import {
  type Framework,
  ported,
  prompt,
  react,
} from "../../../../lib/frameworks";
import { hasCode, navigation } from "../../../../lib/nav";

export async function getStaticPaths() {
  const pages = (await navigation())
    .flatMap(({ pages }) => pages)
    .filter(hasCode);
  return [react, ...ported].flatMap((framework) =>
    pages.map(({ id }) => {
      const name = id.split("/")[1];
      return {
        params: { framework: framework.id, name },
        props: { framework, name },
      };
    }),
  );
}

export const GET: APIRoute<{ framework: Framework; name: string }> = ({
  props,
}) =>
  new Response(`${prompt(props.name, props.framework)}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
