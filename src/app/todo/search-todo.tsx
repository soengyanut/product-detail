import { TodoType } from "@/lib/todo";
import { use, useState } from "react";

export default function SearchTodo({ todoPromises }: { todoPromises: Promise<TodoType[]> }) {
    const todos = use(todoPromises);
    const[search, setSearch] = useState("");
    const searchData= todos.filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));
    return (
        <div>
            <h1>Todo List</h1>
            <ul>
                {searchData.map((todo) => (
                    <div key={todo.id}>
                        <h2>{todo.title}</h2>
                        <p>{todo.completed ? "Completed" : "Not completed"}</p>
                    </div>
                ))}
            </ul>
        </div>
    );
}