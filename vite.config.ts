import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  lint: {
    ignorePatterns: [],
    options: { typeAware: true, typeCheck: true },
    globals: {
      deno: "readonly",
      Deno: "readonly",
    },
    overrides: [
      {
        files: ["apps/web/**/*.{ts,tsx}"],
        plugins: ["unicorn", "typescript", "oxc", "react"],
      },
      {
        files: ["supabase/functions/**/*.ts"],
        plugins: ["typescript", "oxc"],
      },
    ],
  },
});
