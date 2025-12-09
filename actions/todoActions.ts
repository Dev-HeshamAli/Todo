"use server";
import { TodoFormValues } from "@/schema";
import { prisma } from "../lib/prisma";
import { revalidatePath } from "next/cache";
import { ITodo } from "@/interfaces";

// Fetch all todos from the database
export const getUserTodosAction = async ({ userId }: { userId: string | null }) => {
  const todos = await prisma.todo.findMany({
    where: {
      user_Id: userId as string,
    },
    orderBy: {
      createAt: "desc",
    },
  });
  return todos;
};
// Create a new todo in the database
export const createTodoAction = async ({
  title,
  body,
  userId,
  completed,
}: TodoFormValues) => {
  await prisma.todo.create({
    data: {
      title,
      body,
      completed,
      user_Id: userId!,
    },
  });
  revalidatePath("/");
};
// Delete a todo from the database by its ID
export const deleteTodoAction = async (id: string) => {
  await prisma.todo.delete({
    where: {
      id,
    },
  });
  revalidatePath("/");
};
// Update an existing todo in the database
export const updateTodoAction = async ({
  id,
  title,
  body,
  completed,
}: ITodo) => {
  await prisma.todo.update({
    where: {
      id,
    },
    data: {
      title,
      body,
      completed,
    },
  });
  revalidatePath("/");
};
