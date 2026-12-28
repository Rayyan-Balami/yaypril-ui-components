/** The logo in fixed colours: a browser tab has no text colour or theme to take them from. */
import type { APIRoute } from "astro";
import logo from "../assets/logo.svg?raw";

export const GET: APIRoute = () =>
  new Response(
    logo
      .replace("currentColor", "#171717")
      .replace("var(--background)", "#fff"),
  );
