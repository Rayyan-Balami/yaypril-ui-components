<p align="center">
  <a href="https://ui.yaypril.com">
    <img
      src="apps/www/public/og/home.png"
      alt="yaypril/ui: Beautiful React and Astro components."
      width="720"
    >
  </a>
</p>

<h1 align="center">yaypril/ui</h1>

<p align="center">
  Free, accessible UI components you copy into your project and own.<br>
  One command for React and Astro, one AI prompt for Vue, Angular, Svelte and
  Solid.<br>
  Built with <a href="https://ui-sdk.dev">UI SDK</a>.
</p>

<p align="center">
  <a href="https://ui.yaypril.com">Website</a> ·
  <a href="https://ui.yaypril.com/docs">Docs</a> ·
  <a href="https://ui.yaypril.com/docs/components">Components</a> ·
  <a href="https://www.npmjs.com/package/yaypril">npm</a>
</p>

```sh
npx yaypril@latest add button
```

In a project that uses shadcn/ui, its own command works too:

```sh
npx shadcn@latest add https://ui.yaypril.com/r/button.json
```

## About

This repository holds the components of yaypril/ui, the command that copies them, and the site that documents them.

- Every component is made twice: one `.tsx` file in React, or `.astro` files with no React in Astro. Both look and behave the same.
- It is used like shadcn/ui, with the same files, theme and sizes, and [a few other names](https://ui.yaypril.com/docs/shadcn-ui).
- The hooks every project writes again are here too, such as `useCopyToClipboard` and `useLocalStorage`, for React and for Astro.
- You own the code. Components are copied into a project as source files, not installed as a package.
- Keyboard, focus and screen reader behaviour comes from [UI SDK](https://ui-sdk.dev), and is tested in a real browser.
- It is styled with Tailwind CSS 4. Colours, corners and motion come from one theme file.
- Coding agents can use it too. Every page is also Markdown, and each component has a prompt that builds it in Vue, Angular, Svelte or Solid.

To use the components in a project, start with the [installation guide](https://ui.yaypril.com/docs/installation).

## Repository

It is a pnpm workspace.

| Path                                         | What it holds                                                                                         |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`packages/components`](packages/components) | The components, written in React and in Astro.                                                        |
| [`packages/cli`](packages/cli)               | The `yaypril` command, published on npm.                                                              |
| [`apps/www`](apps/www)                       | The website and the docs.                                                                             |
| [`registry`](registry)                       | The components as JSON, which the command and coding agents read. Generated, so never edited by hand. |
| [`scripts`](scripts)                         | The registry build, convention checks, browser tests and link preview pictures.                       |

## Development

You need Node 26.15.1 or newer, and pnpm.

```sh
pnpm install
pnpm dev
```

| Command             | What it does                                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`          | Runs the site locally.                                                                                         |
| `pnpm build`        | Builds the site.                                                                                               |
| `pnpm check`        | Checks formatting, conventions, the registry and types, and runs the command's tests.                          |
| `pnpm test:browser` | Builds the site and tests the components in Chromium. Run `pnpm exec playwright install chromium` once before. |
| `pnpm registry`     | Rebuilds `registry` after a component changes.                                                                 |
| `pnpm og`           | Redraws the link preview pictures.                                                                             |

## Contributing

Found a bug, or missing something? [Open an issue](https://github.com/Rayyan-Balami/yaypril-ui-components/issues).

For a change to the code:

1. Read [CONVENTIONS.md](CONVENTIONS.md). Every component follows it.
2. After changing a component, run `pnpm registry` and commit what it generates.
3. Make sure `pnpm check` and `pnpm test:browser` pass, then open a pull request.

## License

The code is under the [MIT license](LICENSE). You can use the components in any project, including commercial ones. If you publish a copy of this project, keep the copyright notice.

The yaypril name, logo and mascot are not covered by that license. Please give your own project its own name and look. Saying that it is built with yaypril/ui is always fine.

<details>
<summary>Files of the logo and the mascot</summary>

- `apps/www/src/assets/logo.svg`
- `apps/www/public/favicon.svg` and `favicon.ico`
- `apps/www/src/components/site/Mascot.astro`, `mascot.ts`, `tab.ts` and `sounds.ts`

</details>
