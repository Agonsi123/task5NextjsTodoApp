"use client";
import TodoItem from "./TodoItem";

export default function TodoList({todos = [], onEdit, onDelete}) {
    if (!todos.length) return <p className="text-center text-[#333] mt-3">No todos</p>;

    return(
        <div className="flex flex-col gap-4 w-full">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}