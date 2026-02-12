"use client";

import type { Todo } from "./TodoList";

type TodoItemProps = {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
};

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      className={`flex items-center gap-3 px-4 py-3 rounded-xl group hover:bg-zinc-800/50 transition ${
        todo.done ? "opacity-60" : ""
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition border-zinc-600 hover:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
        aria-label={todo.done ? "标记未完成" : "标记完成"}
      >
        {todo.done && (
          <span className="w-2 h-2 rounded-full bg-violet-500" />
        )}
      </button>
      <span
        className={`flex-1 text-left text-zinc-200 ${
          todo.done ? "line-through text-zinc-500" : ""
        }`}
      >
        {todo.text}
      </span>
      <button
        type="button"
        onClick={onDelete}
        className="shrink-0 p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 focus:opacity-100 transition"
        aria-label="删除"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18" />
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          <line x1="10" x2="10" y1="11" y2="17" />
          <line x1="14" x2="14" y1="11" y2="17" />
        </svg>
      </button>
    </li>
  );
}
