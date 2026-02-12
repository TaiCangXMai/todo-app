"use client";

import { useState, useEffect } from "react";
import { TodoItem } from "./TodoItem";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
};

const STORAGE_KEY = "todo-app-items";

function loadTodos(): Todo[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setTodos(loadTodos());
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text,
        done: false,
        createdAt: Date.now(),
      },
    ]);
    setInput("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") addTodo();
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入待办事项..."
            className="flex-1 px-4 py-3 rounded-xl bg-zinc-800 border border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition"
          />
          <button
            type="button"
            onClick={addTodo}
            className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium transition shrink-0"
          >
            添加
          </button>
        </div>
      </div>

      <ul className="max-h-[60vh] overflow-y-auto scrollbar-thin p-2">
        {todos.length === 0 ? (
          <li className="py-12 text-center text-zinc-500 text-sm">
            暂无待办，添加一条试试
          </li>
        ) : (
          todos
            .slice()
            .sort((a, b) => a.createdAt - b.createdAt)
            .map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => toggleTodo(todo.id)}
                onDelete={() => deleteTodo(todo.id)}
              />
            ))
        )}
      </ul>

      {todos.length > 0 && (
        <div className="px-4 py-3 border-t border-zinc-800 text-zinc-500 text-sm">
          共 {todos.length} 项，已完成 {doneCount} 项
        </div>
      )}
    </div>
  );
}
