import "@supabase/functions-js/edge-runtime";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter, createContext } from "@workspace/api";
import { createAuth } from "@workspace/auth";
import { createDb } from "@workspace/db";
import type { Db } from "@workspace/db";

// Module-level singletons — initialized once per cold start
let db: Db | null = null;
let auth: ReturnType<typeof createAuth> | null = null;

function getInstances() {
  const dbUrl = Deno.env.get("DATABASE_URL") ?? Deno.env.get("SUPABASE_DB_URL");
  if (!dbUrl) throw new Error("DATABASE_URL is required");
  db ??= createDb(dbUrl);
  auth ??= createAuth(db);
  return { db, auth };
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);

  try {
    const { db, auth } = getInstances();

    // Route /auth/* to Better Auth handler
    if (url.pathname.includes("/auth")) {
      const response = await auth.handler(req);
      Object.entries(corsHeaders).forEach(([k, v]) => response.headers.set(k, v));
      return response;
    }

    // Route everything else to tRPC
    const response = await fetchRequestHandler({
      endpoint: "/functions/v1/api/trpc",
      req,
      router: appRouter,
      createContext: ({ req }) => createContext({ req, db, auth }),
      onError({ error }) {
        console.error("tRPC error:", error.message);
      },
    });

    Object.entries(corsHeaders).forEach(([k, v]) => response.headers.set(k, v));
    return response;
  } catch (err) {
    console.error("[api] Startup error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
});
