/** Each component's prompt on its own, which `yaypril add` fetches outside Astro. */
import type { APIRoute } from "astro";
import { type Framework, ported, prompt } from "../../../../lib/frameworks";
import { componentPages } from "../../../../lib/nav";

export async function getStaticPaths() {
  const pages = await componentPages();
  return ported.flatMap((framework) =>
    pages.map(({ id }) => {
      const name = id.replace("components/", "");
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
