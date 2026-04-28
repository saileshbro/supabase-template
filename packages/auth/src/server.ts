import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { expo } from "@better-auth/expo";
import { bearer } from "better-auth/plugins";
import type { Db } from "@workspace/db";
import * as schema from "@workspace/db/schema";
import { sendWelcomeEmail } from "@workspace/email";
import { env } from "@workspace/env/server";

export function createAuth(db: Db) {
  return betterAuth({
    baseURL: env.SUPABASE_URL + "/functions/v1/api",
    basePath: "/auth",
    secret: env.BETTER_AUTH_SECRET,
    database: drizzleAdapter(db, {
      provider: "pg",
      schema: {
        user: schema.users,
        session: schema.sessions,
        account: schema.accounts,
        verification: schema.verifications,
      },
    }),
    plugins: [expo(), bearer()],
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
    },
    emailVerification: {
      sendVerificationEmail: async ({ user, url }) => {
        await sendWelcomeEmail({ to: user.email, verifyUrl: url });
      },
    },
    trustedOrigins: [env.SUPABASE_URL, "myapp://"],
  });
}

export type Auth = ReturnType<typeof createAuth>;
