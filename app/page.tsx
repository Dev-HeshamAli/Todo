import { getUserTodosAction } from "@/actions/todoActions";
import AddTodoForm from "@/components/AddTodoForm";
import { TableTodo } from "@/components/TableTodo";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();
  const todo = await getUserTodosAction({ userId: userId });

  return (
    <main className="container xl:max-w-7xl mx-auto p-4">
      <AddTodoForm userId={userId} />
      <TableTodo todos={todo} />
    </main>
  );
}
