import { createAuthClient } from "better-auth/client";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

export function getAuthClient(baseURL: string) {
  return createAuthClient({
    baseURL: baseURL + "/auth",
    plugins: [
      expoClient({
        scheme: "myapp",
        storagePrefix: "myapp",
        storage: SecureStore,
      }),
    ],
  });
}

export type AuthClient = ReturnType<typeof getAuthClient>;
