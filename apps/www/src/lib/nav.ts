import { type CollectionEntry, getCollection } from "astro:content";

/** A docs page. */
export type Page = CollectionEntry<"docs">;

const GROUPS = [
  "Getting started",
  "Frameworks",
  "Actions",
  "Forms",
  "Overlays",
  "Display",
  "Navigation",
  "Feedback",
] as const;

/** Where a page lives. The introduction is the front page of the docs. */
export const href = (page: Page) =>
  page.id === "introduction" ? "/docs" : `/docs/${page.id}`;

/** The picture a link preview shows for a page. */
export const imageHref = (page: string) => `/og/${page}.png`;

/** Whether a page documents a component. */
export const isComponent = (page: Page) => page.id.startsWith("components/");

/** Every page, grouped and in reading order. */
export async function navigation() {
  const pages = await getCollection("docs");
  return GROUPS.map((name) => ({
    name,
    pages: pages
      .filter((page) => page.data.group === name)
      .sort(
        (a, b) =>
          a.data.order - b.data.order ||
          a.data.title.localeCompare(b.data.title),
      ),
  })).filter((group) => group.pages.length);
}

/** The same, with only the pages that document a component. */
export const componentGroups = async () =>
  (await navigation())
    .map(({ name, pages }) => ({ name, pages: pages.filter(isComponent) }))
    .filter((group) => group.pages.length);
