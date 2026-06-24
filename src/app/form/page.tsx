"use client";

import { useActionState } from "react";
import { createPost } from "../sort/action";

const initialState = {
    message: "",
};

export default function Form() {
    const[state,formActiom,pending] = useActionState(createPost,initialState);
    return(
        <form className="border-2 p-5" action={formActiom}>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" className="border-2 p-2 w-full"/>
        <button type="submit" className="bg-blue-500 text-white p-2 mt-2" disabled={pending}>Submit</button>
        <p>{state.message}</p>
        </form>
    )

}


