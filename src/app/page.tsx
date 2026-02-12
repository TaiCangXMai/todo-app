import { TodoList } from "@/components/TodoList";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-lg">
        <header className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">
            我的待办清单
          </h1>
          <p className="mt-2 text-zinc-500 text-sm">
            添加任务，完成后勾选，不需要的可以删除
          </p>
        </header>
        <TodoList />
      </div>
    </main>
  );
}
