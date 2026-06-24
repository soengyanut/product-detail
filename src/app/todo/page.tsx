import { Suspense } from "react";
import SearchTodo from "./search-todo";
import { TodoType } from "@/lib/todo";

async function getTodo() : Promise<TodoType[]> {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    return res.json();
}

export default function Todo(){
    const todoPromises = getTodo();
    return (
        <div>
            <Suspense fallback={
                <p>Loading...</p>
            }>
                <SearchTodo todoPromises={todoPromises}/>
            </Suspense>
           
        </div>
    );
}