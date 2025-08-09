"use client";
import { useState, useEffect } from "react";

export default function TodoForm({ onSubmit, existingTodo, onCancel }) {
    const [title, setTitle] = useState("");

    useEffect(() => {
        if (existingTodo) setTitle(existingTodo.title);
    }, [existingTodo]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onSubmit({ ...existingTodo, title, completed: false});
        setTitle("");
    };

    return(
        <form onSubmit={handleSubmit}
            className="flex flex-col gap-2  p-4 bg-white rounded shadow max-w-md w-full"
        >
            <input
                type="text"
                className="flex-grow border border-gray-300 rounded px-3 py-2 text-[#777] outline-none"
                placeholder="Add new todo..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <div className=" flex gap-2">
                <button type="submit"
                    className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 cursor-pointer"
                >
                    {existingTodo ? "Update" : "Add"}
                </button>
                {onCancel && (
                    <button type="button"
                        onClick={() => {
                            setTitle("");
                            onCancel();
                        }}
                        className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}