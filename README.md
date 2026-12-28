# yaypril/ui

Free, accessible UI components that you copy into your project and own. One command for Astro, one prompt for React, Vue, Angular, Svelte and Solid. Behaviour comes from [UI SDK](https://ui-sdk.dev).

- **Astro**: a command copies the components as `.astro` files.
- **React, Vue, Angular, Svelte and Solid**: every component page has a prompt for your coding agent.

## Use it

You need Tailwind CSS 4 and Node 22.23.4 or newer. In an Astro project:

```
npx yaypril@latest init
npx yaypril@latest add button
```

`init` sets up Tailwind, the `@/*` alias and the theme. In any other framework it copies the theme, and the prompt on a component's page does the rest.

Import the theme once, in your layout. It already imports Tailwind.

```astro
---
import "@/styles/globals.css";
import Button from "@/components/ui/button/Button.astro";
---

<Button>Save</Button>
```

`add` copies a component and what it builds on into `src/`, and keeps files you have changed unless you name their component with `--overwrite`. `list` shows every component, `view <name>` prints one without writing anything.

To retheme, edit the `:root` and `.dark` blocks in `src/styles/theme.css`. `<html class="dark">` switches to dark.

## Work on it

```
packages/components/   the components: the one source
packages/cli/          the yaypril command
apps/www/              the site and docs
registry/              generated from the components, read by the command
scripts/               registry build, convention checks, browser tests and link preview pictures
```

```
pnpm install
pnpm dev        # the site
pnpm build
pnpm check      # lint, conventions, registry, types, tests
pnpm registry   # rebuild registry/ after changing a component
pnpm og         # redraw the link preview pictures, after changing how a component looks or adding a page
pnpm test:browser   # behaviour and ARIA patterns in Chromium (once: pnpm exec playwright install chromium)
```

Every component follows [CONVENTIONS.md](CONVENTIONS.md). Read it before adding or changing one.

## License

[MIT](LICENSE)
