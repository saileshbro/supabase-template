import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl py-24 text-center">
      <h1 className="mb-4 text-4xl font-bold tracking-tight">
        Full-stack monorepo template
      </h1>
      <p className="mb-8 text-lg text-zinc-500">
        React · tRPC · Drizzle · Better Auth · Supabase Edge Functions · Expo
      </p>
      <div className="flex justify-center gap-3">
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Get started <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/login"
          className="inline-flex items-center rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800"
        >
          Sign in
        </Link>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-4 text-left sm:grid-cols-3">
        {[
          { title: "tRPC", desc: "End-to-end type safety from Edge Function to client" },
          { title: "Better Auth", desc: "Email verification, sessions, bearer tokens" },
          { title: "Drizzle ORM", desc: "Type-safe SQL queries with schema-first migrations" },
          { title: "Supabase", desc: "Postgres database + Deno Edge Functions" },
          { title: "Expo", desc: "React Native mobile app sharing tRPC types" },
          { title: "Astro", desc: "Static docs site included in the monorepo" },
        ].map((f) => (
          <div key={f.title} className="rounded-lg border p-4">
            <h3 className="mb-1 font-semibold">{f.title}</h3>
            <p className="text-sm text-zinc-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
