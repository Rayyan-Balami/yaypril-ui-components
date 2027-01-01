/** Each React component and hook for `npx shadcn add`. */
import type { APIRoute } from "astro";
import { shadcnItem, shadcnNames } from "../../lib/shadcn";

export const getStaticPaths = () =>
  shadcnNames.map((name) => ({ params: { name } }));

export const GET: APIRoute<never, { name: string }> = ({ params }) =>
  Response.json(shadcnItem(params.name));
