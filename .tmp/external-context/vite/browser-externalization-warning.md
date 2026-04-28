---
source: Context7 API
library: Vite
package: vite
topic: browser externalization warning
fetched: 2026-03-23T00:00:00Z
official_docs: https://vite.dev/guide/troubleshooting
---

## When the warning appears

If a client/browser module imports a Node.js builtin or other server-only module, Vite warns that it has been externalized for browser compatibility.

> Module "fs" has been externalized for browser compatibility. Cannot access "fs.readFile" in client code.

## Why it happens

- Vite does **not** automatically polyfill Node.js modules.
- The warning means browser code is trying to pull in server-only APIs.

## Recommended fix

- Do **not** import Node.js modules in browser code.
- Keep server-only modules out of the client dependency graph.
- If the import comes from a third-party package that should work in the browser, report it upstream.
- Only add polyfills manually if you truly need browser-side compatibility.

## Troubleshooting notes

- The issue is usually a boundary problem, not a Vite bug.
- Review transitive imports from shared modules and linked packages.
- If the warning appears after changes, restart dev server and clear optimized deps if needed.
