/** The link preview picture of every page. */
import { getCollection } from "astro:content";
import { OGImageRoute } from "astro-og-canvas";
import { frameworks } from "../../lib/frameworks";
import { isComponent } from "../../lib/nav";
import { TAGLINE } from "../../lib/site";

const docs = await getCollection("docs");
const names = frameworks.map(({ label }) => label).join(", ");
const text = { families: ["Geist"] };

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: {
    home: {
      title: TAGLINE,
      description: "Accessible, free and easy to make your own.",
    },
    components: {
      title: "Every component",
      description: `${docs.filter(isComponent).length} accessible components, with live examples and full docs.`,
    },
    ...Object.fromEntries(
      docs.map((page) => [
        page.id,
        {
          title: isComponent(page)
            ? page.data.title
            : (page.data.search ?? page.data.title),
          description: page.data.description,
        },
      ]),
    ),
  },
  getImageOptions: (_, { title, description }) => ({
    title,
    description: `${description}\n\n${names}`,
    logo: { path: "./src/assets/og-logo.png" },
    padding: 72,
    bgGradient: [[250, 250, 250]],
    fonts: [
      "./node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
    ],
    font: {
      title: { ...text, color: [23, 23, 23], size: 76, weight: "SemiBold" },
      description: {
        ...text,
        color: [102, 102, 102],
        size: 33,
        lineHeight: 1.4,
      },
    },
  }),
});
