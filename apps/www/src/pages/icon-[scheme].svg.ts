import type { APIRoute, GetStaticPaths } from "astro";
import logo from "../assets/logo.svg?raw";

/** The logo standing still, for a light and a dark tab in Safari. See Head.astro. */
const COLORS = { light: "#171717", dark: "#fff" };

export const getStaticPaths = (() =>
  Object.entries(COLORS).map(([scheme, color]) => ({
    params: { scheme },
    props: { color },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(logo.replace("currentColor", props.color), {
    headers: { "Content-Type": "image/svg+xml" },
  });
