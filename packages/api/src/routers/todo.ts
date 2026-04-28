import { eq, and, desc } from "drizzle-orm";
import { z } from "zod";
import { router, protectedProcedure } from "../trpc.ts";
import { todos } from "@workspace/db/schema";

export const todoRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return ctx.db
      .select()
      .from(todos)
      .where(eq(todos.userId, ctx.session.user.id))
      .orderBy(desc(todos.createdAt));
  }),

  create: protectedProcedure
    .input(z.object({ text: z.string().min(1).max(500) }))
    .mutation(async ({ ctx, input }) => {
      const [todo] = await ctx.db
        .insert(todos)
        .values({ userId: ctx.session.user.id, text: input.text })
        .returning();
      return todo!;
    }),

  toggle: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const [current] = await ctx.db
        .select({ completed: todos.completed })
        .from(todos)
        .where(and(eq(todos.id, input.id), eq(todos.userId, ctx.session.user.id)));

      if (!current) throw new Error("Todo not found");

      const [updated] = await ctx.db
        .update(todos)
        .set({ completed: !current.completed })
        .where(and(eq(todos.id, input.id), eq(todos.userId, ctx.session.user.id)))
        .returning();
      return updated!;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .delete(todos)
        .where(and(eq(todos.id, input.id), eq(todos.userId, ctx.session.user.id)));
      return { id: input.id };
    }),
});
