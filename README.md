<p align="center">
  <a href="https://ui.yaypril.com">
    <img
      src="apps/www/public/og/home.png"
      alt="yaypril/ui: Let your agent build the UI components."
      width="720"
    >
  </a>
</p>

<h1 align="center">yaypril/ui</h1>

<p align="center">
  Free, accessible UI components that you copy into your project and own.
</p>

<p align="center">
  <a href="https://ui.yaypril.com">Website</a> ·
  <a href="https://ui.yaypril.com/docs">Docs</a> ·
  <a href="https://ui.yaypril.com/docs/components">Components</a> ·
  <a href="https://www.npmjs.com/package/yaypril">npm</a>
</p>

## About

This repository holds the components of yaypril/ui, the command that copies them, and the site that documents them.

- **You own the code.** Components are copied into a project as source files, not installed as a package.
- **Accessible.** Keyboard, focus and screen reader behaviour comes from [UI SDK](https://ui-sdk.dev), and is tested in a real browser.
- **Styled with Tailwind CSS 4.** Colours, corners and motion come from one theme file.
- **Made for coding agents too.** Every component page has a prompt that an agent follows to build it in Vue, Angular, Svelte or Solid, or in React when it has no React version yet.

To use the components in a project, start with the [installation guide](https://ui.yaypril.com/docs/installation).

## Repository

It is a pnpm workspace.

| Path                                         | What it holds                                                                                         |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| [`packages/components`](packages/components) | The components, written in Astro, and in React where a component is ready for it.                     |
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
- `apps/www/src/components/site/Mascot.astro`, `mascot.ts` and `sounds.ts`

</details>
