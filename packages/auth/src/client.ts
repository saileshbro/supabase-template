import { createAuthClient } from "better-auth/client";

export function getAuthClient(baseURL: string) {
  return createAuthClient({ baseURL: baseURL + "/auth" });
}

export type AuthClient = ReturnType<typeof getAuthClient>;
