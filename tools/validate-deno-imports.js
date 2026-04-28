#!/usr/bin/env node
/**
 * Validates that deno.json imports are consistent with the monorepo
 * Run: node tools/validate-deno-imports.js
 */

import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DENO_JSON_DIR = resolve(ROOT, "supabase/functions/trpc");

async function main() {
  console.log("🔍 Validating deno.json imports...\n");

  const denoJsonContent = await readFile(resolve(DENO_JSON_DIR, "deno.json"), "utf-8");
  const denoJson = JSON.parse(denoJsonContent);

  const imports = denoJson.imports || {};
  const errors = [];
  const warnings = [];

  for (const [specifier, resolved] of Object.entries(imports)) {
    // Check relative imports (monorepo packages)
    if (resolved.startsWith("../../../")) {
      // Resolve from the deno.json directory properly
      const fullPath = resolve(DENO_JSON_DIR, resolved);

      try {
        await readFile(fullPath, "utf-8");
        console.log(`✅ ${specifier} → ${String(resolved)}`);
      } catch {
        errors.push(`❌ ${specifier} → ${String(resolved)} (file not found: ${fullPath})`);
      }
    }
    // Check npm: imports
    else if (resolved.startsWith("npm:")) {
      const packageName = resolved.replace("npm:", "").split("@")[0];
      console.log(`📦 ${specifier} → npm:${packageName}`);
    }
    // Check jsr: imports
    else if (resolved.startsWith("jsr:")) {
      console.log(`🎯 ${specifier} → jsr:${resolved.replace("jsr:", "")}`);
    }
  }

  console.log("\n--- Results ---\n");

  if (errors.length > 0) {
    console.log("Errors:");
    errors.forEach((e) => console.log(e));
    console.log("\n❌ Validation FAILED\n");
    process.exit(1);
  }

  if (warnings.length > 0) {
    console.log("Warnings:");
    warnings.forEach((w) => console.log(w));
  }

  console.log("✅ All imports validated successfully\n");
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
