<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, but it invokes Vite through `vp dev` and `vp build`.

## Vite+ Workflow

`vp` is a global binary that handles the full development lifecycle. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

### Start

- create - Create a new project from a template
- migrate - Migrate an existing project to Vite+
- config - Configure hooks and agent integration
- staged - Run linters on staged files
- install (`i`) - Install dependencies
- env - Manage Node.js versions

### Develop

- dev - Run the development server
- check - Run format, lint, and TypeScript type checks
- lint - Lint code
- fmt - Format code
- test - Run tests

### Execute

- run - Run monorepo tasks
- exec - Execute a command from local `node_modules/.bin`
- dlx - Execute a package binary without installing it as a dependency
- cache - Manage the task cache

### Build

- build - Build for production
- pack - Build libraries
- preview - Preview production build

### Manage Dependencies

Vite+ automatically detects and wraps the underlying package manager such as pnpm, npm, or Yarn through the `packageManager` field in `package.json` or package manager-specific lockfiles.

- add - Add packages to dependencies
- remove (`rm`, `un`, `uninstall`) - Remove packages from dependencies
- update (`up`) - Update packages to latest versions
- dedupe - Deduplicate dependencies
- outdated - Check for outdated packages
- list (`ls`) - List installed packages
- why (`explain`) - Show why a package is installed
- info (`view`, `show`) - View package information from the registry
- link (`ln`) / unlink - Manage local package links
- pm - Forward a command to the package manager

### Maintain

- upgrade - Update `vp` itself to the latest version

These commands map to their corresponding tools. For example, `vp dev --port 3000` runs Vite's dev server and works the same as Vite. `vp test` runs JavaScript tests through the bundled Vitest. The version of all tools can be checked using `vp --version`. This is useful when researching documentation, features, and bugs.

## Common Pitfalls

- **Using the package manager directly:** Do not use pnpm, npm, or Yarn directly. Vite+ can handle all package manager operations.
- **Always use Vite commands to run tools:** Don't attempt to run `vp vitest` or `vp oxlint`. They do not exist. Use `vp test` and `vp lint` instead.
- **Running scripts:** Vite+ built-in commands (`vp dev`, `vp build`, `vp test`, etc.) always run the Vite+ built-in tool, not any `package.json` script of the same name. To run a custom script that shares a name with a built-in command, use `vp run <script>`. For example, if you have a custom `dev` script that runs multiple services concurrently, run it with `vp run dev`, not `vp dev` (which always starts Vite's dev server).
- **Do not install Vitest, Oxlint, Oxfmt, or tsdown directly:** Vite+ wraps these tools. They must not be installed directly. You cannot upgrade these tools by installing their latest versions. Always use Vite+ commands.
- **Use Vite+ wrappers for one-off binaries:** Use `vp dlx` instead of package-manager-specific `dlx`/`npx` commands.
- **Import JavaScript modules from `vite-plus`:** Instead of importing from `vite` or `vitest`, all modules should be imported from the project's `vite-plus` dependency. For example, `import { defineConfig } from 'vite-plus';` or `import { expect, test, vi } from 'vite-plus/test';`. You must not install `vitest` to import test utilities.
- **Type-Aware Linting:** There is no need to install `oxlint-tsgolint`, `vp lint --type-aware` works out of the box.

## Review Checklist for Agents

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to validate changes.
<!--VITE PLUS END-->

## Learned User Preferences

- Prefer React 19 `<Activity>` with `mode="visible"` or `mode="hidden"` over unmounting branches or using `{condition && <element />}` when toggling UI that should keep state or pause effects while hidden.
- Prefer optional chaining for nullable values (for example `errors.field?.message`) when those values drive visibility or copy.
- Prefer Zod (`safeParse`) for parsing JSON read from `localStorage` or other untrusted strings instead of ad hoc `JSON.parse` plus type assertions.
- Keep React Compiler–friendly structure: avoid complex expressions (including optional chaining and nullish coalescing) inside `try/catch` blocks that sit in component bodies; move parsing or validation into module-level helpers or separate steps outside the component.
- Keep JSX comments short; avoid long explanatory comments in markup.
- Prefer semantic theme tokens (`bg-background`, `text-foreground`, `border-border`, `text-muted-foreground`) for light and dark themes instead of hardcoded `bg-black` / `text-white` pairs.
- For theme mode, support system / light / dark with persistence; respect `prefers-reduced-motion` when animating theme changes.

## Learned Workspace Facts

- The repo uses **pnpm** (`packageManager` in root `package.json`) and **`pnpm-workspace.yaml`**. Shared dependency versions live under **`catalog`** in **`pnpm-workspace.yaml`**. Vite+ **`vp run`** and **`vp install`** read the workspace layout. Install with **`pnpm install`** (or `pnpm` via `corepack enable`), then use **`vp`** / **`pnpm exec vp`** from the repo root.
- With **pnpm**, `@base-ui/react` and similar libraries can resolve a **second copy of `react`**, causing invalid hook calls in dev. The web app fixes this via **`resolve.dedupe`** and **`resolve.alias`** to the app’s `react` / `react-dom` in [`apps/web/vite.config.ts`](apps/web/vite.config.ts), plus root **`pnpm.overrides`** for `react` and `react-dom` in [`package.json`](package.json).
- The web app uses Tailwind v4 with `@tailwindcss/vite`. Custom theme tokens (for example shadcn-style `border-border`) require loading `tailwind.config.js` from CSS (for example `@config`) and using the v4 entry (`@import "tailwindcss"`). Running Tailwind v3 through PostCSS at the same time conflicts with v4 directives and `@layer` usage.
- The browser client calls tRPC via Supabase Edge Functions at `{VITE_SUPABASE_URL}/functions/v1/trpc` with the anon key in `Authorization`. If `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` are unset, requests can resolve with `undefined` in the URL or header; local dev needs a populated `apps/web/.env` or equivalent env defaults.
- `vp lint` and shared Oxlint options are configured in the **root** [`vite.config.ts`](vite.config.ts) under `lint` (including overrides such as the React plugin for `apps/web`); `vp lint` does not use an **`apps/web`-only** `.oxlintrc.json` by itself.
- Root **`pnpm run dev`** / **`vp run dev`** runs **`@ipo-notifier/web`** and **`@ipo-notifier/supabase`** dev scripts in parallel.
- **`apps/web`** route and layout files use **kebab-case** filenames (for example `home.tsx`, `issues.tsx`, `layout.tsx`).
- On **macOS** case-insensitive volumes, renaming files for casing only (for example `Home.tsx` → `home.tsx`) may require a **two-step** `git mv` through a temporary name so Git’s index matches the filesystem.
- **Cloudflare Pages** (and similar CI): build from the repo root with pnpm (for example `pnpm install --frozen-lockfile && pnpm --filter @ipo-notifier/web run build`), set the output directory to **`apps/web/dist`**, use **Node 22+**, and list every direct dependency (for example **`@base-ui/react`**) in **`apps/web/package.json`** so CI installs types and packages.
