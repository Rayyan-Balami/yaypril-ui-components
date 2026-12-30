import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { GROUPS } from "./lib/groups";

/** Every docs page. The component pages are also where the registry gets its descriptions. */
const docs = defineCollection({
  loader: glob({ base: "./src/content/docs", pattern: "**/*.mdx" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** What people search for, when the title alone does not say it. */
    search: z.string().optional(),
    /** A component needs none: they are one list, in alphabetical order. */
    group: z.enum(GROUPS).default("Components"),
    order: z.number().default(0),
  }),
});

export const collections = { docs };
