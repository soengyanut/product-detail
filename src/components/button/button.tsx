"use client"

import notFound from "@/app/product/[slug]/not-found";
import { useState } from "react"

export default function Button(){
    const [error, setError] = useState<any>();

    function handleClick(){
        try {
            throw new Error("An error occurred");
        }catch(reason){
            setError(reason);
        }
    }
    if(error){
        notFound();
    }

    return(
        <button onClick={handleClick} className="bg-red-500 text-white p-2">Click me</button>

    ); 
}