import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { markdown, markdownHref, markdownKits } from "../../lib/markdown";
import type { Page } from "../../lib/nav";
import type { Kit } from "../../lib/registry";

export async function getStaticPaths() {
  const pages = await getCollection("docs");
  return pages.flatMap((page) =>
    markdownKits(page).map((kit) => ({
      params: { slug: markdownHref(page, kit).slice("/docs/".length, -3) },
      props: { page, kit },
    })),
  );
}

export const GET: APIRoute<{ page: Page; kit: Kit }> = ({ props }) =>
  new Response(markdown(props.page, props.kit), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
