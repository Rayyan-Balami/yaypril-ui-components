# yaypril

Free, accessible UI components you copy into your project and own.

One command for React and Astro, one AI prompt for Vue, Angular, Svelte and Solid. This is the command of [yaypril/ui](https://ui.yaypril.com), built with [UI SDK](https://ui-sdk.dev).

```
npx yaypril@latest init
npx yaypril@latest add button
```

It reads your framework from `package.json`: React, Astro, Vue, Angular, Svelte or Solid.

- `init` sets the project up, once: the theme, and a part in `AGENTS.md` for your coding agent. In React also `lib/utils.ts`. In Astro also Tailwind, the `@/` alias, and a first page if the project is empty.
- `add [name...]` adds components and hooks. With no name, you choose from a list.
  - In React it copies one file per component and installs the packages it needs.
  - In Astro it does the same, with a folder of `.astro` files per component.
  - Elsewhere it copies a prompt for your coding agent, or prints it when the agent runs the command itself.
- `diff [name...]` compares your copy with the latest, in React and Astro. With no name, it lists what differs.
- `list` lists every component and hook.
- `view <name...>` prints the files of one, without writing anything.

If you already have a component, `add` asks before it replaces it. In a script it keeps yours, unless you pass `--overwrite`. In a project that uses shadcn/ui, it runs shadcn's own command, so your theme and your other components stay. [Every option](https://ui.yaypril.com/docs/commands) is in the docs.

Run it in your app's folder, also in a monorepo. Sharing one copy from a separate UI package is not supported yet.

## License

The code is under the [MIT license](LICENSE). The yaypril name, the logo and the mascot are not part of it.
