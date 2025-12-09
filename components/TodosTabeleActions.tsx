"use client";
import { Trash } from "lucide-react";
import { Button } from "./ui/button";
import { deleteTodoAction } from "@/actions/todoActions";
import Spiner from "./Spiner";
import { useState } from "react";
import EditTodoForm from "./EditTodoForm";
import { ITodo } from "@/interfaces";

const TodosTabeleActions = ({ todo }: { todo: ITodo }) => {
  const [loading, setLoading] = useState(false);
  return (
    <>
      {/* <Button size={"icon"}>
        <Pen size={16} />
      </Button> */}
      <EditTodoForm todo={todo} />
      <Button
        size={"icon"}
        variant="destructive"
        onClick={async () => {
          setLoading(true);
          await deleteTodoAction(todo.id as string);
          setLoading(false);
        }}
      >
        {loading ? <Spiner /> : <Trash size={16} />}
      </Button>
    </>
  );
};

export default TodosTabeleActions;
