import { type CollectionEntry, getCollection } from "astro:content";
import { GROUPS } from "./groups";

/** A docs page. */
export type Page = CollectionEntry<"docs">;

/** The parts of the docs, each with a link in the header and a list of its own beside its pages. */
export const SECTIONS = {
  docs: { title: "Docs", href: "/docs" },
  components: { title: "Components", href: "/docs/components" },
  hooks: { title: "Hooks", href: "/docs/hooks" },
};
export type Section = keyof typeof SECTIONS;

/** The section a page is in, by its path: "/docs/hooks/use-in-view". */
export const sectionOf = (path: string): Section =>
  (["components", "hooks"] as const).find((name) =>
    `${path}/`.startsWith(`${SECTIONS[name].href}/`),
  ) ?? "docs";

/** Where a page lives. The introduction is the front page of the docs. */
export const href = (page: Page) =>
  page.id === "introduction" ? "/docs" : `/docs/${page.id}`;

/** The picture a link preview shows for a page. */
export const imageHref = (page: string) => `/og/${page}.png`;

/** Whether a page is about something to add to a project: a component or a hook. */
export const hasCode = (page: Page) => sectionOf(href(page)) !== "docs";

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

/** The groups of one section. The components are under their first letters. */
export async function groupsOf(section: Section) {
  const groups = (await navigation()).filter(
    ({ pages }) => sectionOf(href(pages[0])) === section,
  );
  if (section !== "components") return groups;
  const letters = Map.groupBy(
    groups.flatMap(({ pages }) => pages),
    (page) => page.data.title[0],
  );
  return [...letters].map(([name, pages]) => ({ name, pages }));
}

/** The pages of one section, in reading order. */
export const pagesOf = async (section: Section) =>
  (await groupsOf(section)).flatMap(({ pages }) => pages);
