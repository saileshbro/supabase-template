import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
declare const Deno: { env: { toObject(): Record<string, string> } } | undefined;

if (typeof Deno === "undefined") {
  await import("dotenv/config");
}

const rawEnv =
  typeof Deno !== "undefined"
    ? (Object.fromEntries(Object.entries(Deno.env.toObject()).map(([k, v]) => [k, v])) as Record<
        string,
        string | undefined
      >)
    : ({ ...process.env } as Record<string, string | undefined>);

export const env = createEnv({
  server: {
    DATABASE_URL: z.string().min(1),
    SUPABASE_URL: z.string().url(),
    SUPABASE_ANON_KEY: z.string().min(1),
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
    BETTER_AUTH_SECRET: z.string().min(32),
    RESEND_API_KEY: z.string().min(1),
    RESEND_FROM_EMAIL: z.email(),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  },
  runtimeEnv: rawEnv,
  emptyStringAsUndefined: true,
});
