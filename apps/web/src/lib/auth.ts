import { getAuthClient } from "@workspace/auth/client";
import { env } from "@workspace/env/web";

export const authClient = getAuthClient(env.VITE_SUPABASE_URL + "/functions/v1/api");
