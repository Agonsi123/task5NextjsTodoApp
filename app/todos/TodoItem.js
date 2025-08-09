"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TodoItem({todo, onEdit, onDelete}) {
    const router = useRouter();

    const handleViewDetails = (todo) => {
        localStorage.setItem("selectedTodo", JSON.stringify(todo));
        router.push(`/view/${todo.id}`);
    };


    return(
        <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-gray-100 rounded shadow w-full gap-2 text-black">
            <span className={`${todo.completed ? "line-through text-gray-500" : ""}`}>
                {todo.title}
            </span>
            <div className="flex gap-2">
                <Link href={`/view/${todo.id}`} onClick={() => handleViewDetails(todo)} >
                    <button
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-700 cursor-pointer">
                        View
                    </button>
                </Link>
                <button type="button" onClick={() => onEdit(todo)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-700 cursor-pointer"    
                >
                    Edit
                </button>
                <button type="button" onClick={() => onDelete(todo.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700 cursor-pointer"    
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

