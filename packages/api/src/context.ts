import type { Db } from "@workspace/db";
import type { Auth } from "@workspace/auth";

export type CreateContextOptions = {
  req: Request;
  db: Db;
  auth: Auth;
};

export async function createContext({ req, db, auth }: CreateContextOptions) {
  const session = await auth.api.getSession({ headers: req.headers });
  return {
    req,
    db,
    auth,
    session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
