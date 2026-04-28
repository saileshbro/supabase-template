import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_SUPABASE_URL: z.string().url().default("http://127.0.0.1:54321"),
    VITE_SUPABASE_ANON_KEY: z.string().min(1),
    VITE_SITE_URL: z.string().url().default("http://localhost:5173"),
  },
  runtimeEnv: (import.meta as any).env,
  emptyStringAsUndefined: true,
});
