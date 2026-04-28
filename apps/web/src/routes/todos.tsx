import { useState } from "react";
import { trpc } from "@/utils/api";
import { authClient } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const utils = trpc.useUtils();

  const { data: todos, isPending } = trpc.todo.list.useQuery();

  const create = trpc.todo.create.useMutation({
    onSuccess: () => utils.todo.list.invalidate(),
  });
  const toggle = trpc.todo.toggle.useMutation({
    onSuccess: () => utils.todo.list.invalidate(),
  });
  const remove = trpc.todo.delete.useMutation({
    onSuccess: () => utils.todo.list.invalidate(),
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    create.mutate({ text: text.trim() });
    setText("");
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    navigate("/login");
  };

  return (
    <div className="mx-auto max-w-lg py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Todos</h1>
        <button
          onClick={handleSignOut}
          className="text-sm text-zinc-500 underline hover:text-zinc-700"
        >
          Sign out
        </button>
      </div>

      <form onSubmit={handleAdd} className="mb-6 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a todo…"
          className="flex-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-500"
        />
        <button
          type="submit"
          disabled={create.isPending}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
        >
          Add
        </button>
      </form>

      {isPending && <p className="text-sm text-zinc-400">Loading…</p>}

      <ul className="flex flex-col gap-2">
        {todos?.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center gap-3 rounded-lg border px-4 py-3"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggle.mutate({ id: todo.id })}
              className="h-4 w-4 cursor-pointer accent-zinc-900 dark:accent-zinc-100"
            />
            <span
              className={`flex-1 text-sm ${todo.completed ? "text-zinc-400 line-through" : ""}`}
            >
              {todo.text}
            </span>
            <button
              onClick={() => remove.mutate({ id: todo.id })}
              className="text-zinc-400 hover:text-red-500"
              aria-label="Delete todo"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {todos?.length === 0 && !isPending && (
        <p className="text-sm text-zinc-400">No todos yet. Add one above.</p>
      )}
    </div>
  );
}
