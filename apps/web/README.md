# React + TypeScript + Vite

This app uses [Vite+](https://voidzero.dev/) for development, **Oxlint** for linting (`vp lint`), and **Oxfmt** for formatting (`vp fmt`). Lint and type-aware options live in the root [`vite.config.ts`](../../vite.config.ts) under `lint` (including a React plugin override for `apps/web`).

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev and build performance. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Linting and formatting

- Run `pnpm lint` / `pnpm check` from the app directory, or use `vp lint`, `vp fmt`, and `vp check` as described in the root [`AGENTS.md`](../../AGENTS.md).
- For migration from ESLint, see [Migrate from ESLint](https://oxc.rs/docs/guide/usage/linter/migrate-from-eslint).

Currently, two official Vite React plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)
