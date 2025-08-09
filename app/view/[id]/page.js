"use client";

import { useEffect, useState } from "react";
// import { getTodoById } from "@/app/utils/helper";
import {useRouter} from "next/navigation";
import Link from "next/link";

export default function ViewTodo() {
   const [todo, setTodo] = useState(null);
   const router = useRouter();

   useEffect(() => {
    const storedTodo = localStorage.getItem("selectedTodo");
    if (storedTodo) {
        setTodo(JSON.parse(storedTodo));
    } else {
        router.push("/")
    }
   }, [router]);

   if (!todo) return <p className="text-center">Loading...</p>;

    console.log(todo);



    return(
        <main className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-10">
            <div className="p-4 flex flex-col items-center gap-4">
                <h2 className="text-xl font-bold text-[#333]">
                    Todo Details
                </h2>
                <div className="bg-white p-4 shadow rounded w-full max-w-md">
                    <p className="text-[#333] flex gap-2"><strong>ID:</strong>{todo.id}</p>
                    <p className="text-[#333] flex gap-2"><strong>Title:</strong>{todo.title}</p>
                    {todo.completed !== undefined && (
                        <p className="text-[#333] flex gap-2"><strong>Status:</strong>{todo.completed ? "Completed" : "Pending"}</p>
                    )}
                </div>
                
                <button
                onClick={() => router.push("/")} 
                className="text-[#ebe6e6] bg-gray-500 px-4 py-1 rounded hover:bg-gray-700 cursor-pointer">
                    Back to Todo List
                </button>
               
            </div>
        </main>
    );
}