import { publicProcedure, router } from "../trpc.ts";
import { todoRouter } from "./todo.ts";

export const appRouter = router({
  healthCheck: publicProcedure.query(() => "OK"),
  todo: todoRouter,
});

export type AppRouter = typeof appRouter;
