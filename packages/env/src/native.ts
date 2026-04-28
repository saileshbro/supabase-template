import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

// Metro only injects process.env.VAR individually — process.env directly is {}
export const env = createEnv({
  clientPrefix: "EXPO_PUBLIC_",
  client: {
    EXPO_PUBLIC_API_URL: z.string().url().default("http://localhost:54321/functions/v1/api"),
  },
  runtimeEnv: {
    EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL,
  },
  emptyStringAsUndefined: true,
});
