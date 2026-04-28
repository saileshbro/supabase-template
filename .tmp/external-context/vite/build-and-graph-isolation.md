---
source: Context7 API
library: Vite
package: vite
topic: build configuration and dependency graph isolation
fetched: 2026-03-23T00:00:00Z
official_docs: https://vite.dev/guide/build
---

## Build configuration for excluding code from bundles

Use `build.rolldownOptions` to customize the production bundle.

In library mode, externalize dependencies you do not want bundled:

```js
export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "lib/main.js"),
      name: "MyLib",
      fileName: "my-lib",
    },
    rolldownOptions: {
      external: ["vue"],
      output: {
        globals: { vue: "Vue" },
      },
    },
  },
});
```

## Dependency graph isolation

- Vite crawls entry points and pre-bundles discovered bare imports.
- Linked packages outside `node_modules` are treated as source; Vite crawls their dependencies instead of bundling them automatically.
- Use `optimizeDeps.include` to force pre-bundling of linked or hard-to-discover deps.
- Use `optimizeDeps.exclude` to keep selected deps out of pre-bundling.
- `optimizeDeps.noDiscovery: true` disables automatic discovery and only optimizes explicit `include` entries.
- CommonJS deps should not be excluded from optimization; if an ESM dep contains nested CJS, add the CJS dep to `optimizeDeps.include`.

## Troubleshooting steps

- Restart dev server with `--force` after linking/unlinking dependencies.
- Clear `node_modules/.vite` if the optimized graph is stale.
- Disable browser cache in DevTools when debugging dep changes.
- Check whether a shared module is leaking server-only imports into client code.
