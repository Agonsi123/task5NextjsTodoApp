"use client";

import { useState, useEffect } from "react";
import { getTodos, createTodo, upDateTodo, deleteTodo } from "./utils/helper";
import TodoForm from "./todos/TodoForm";
import TodoList from "./todos/TodoList";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  // Load todos from localStorage first, then from API
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
    
    const loadTodos = async () => {
      const fetchedTodos = await getTodos();
      setTodos(fetchedTodos);
      // Save fetched Data to localStorage
      localStorage.setItem("todos", JSON.stringify(fetchedTodos));
    };
    loadTodos();
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  console.log(todos);

  // To handle add todos to the list
  const handleAddTodo = (todo) => {
    setTodos(createTodo(todos, todo));
    alert("You successfully added to the list");
  };

  // Handle update or edit (full form edit)
  const handleUpdate = (todo) => {
    setTodos(upDateTodo(todos, todo));
    setEditingTodo(null);
    alert("You successfully updated your list");
  };

// Handle delete
  const handleDelete = (id) => {
    console.log('handleDelete called with id:', id, 'typeof:', typeof id);
    setTodos((prev) => {
      const next = deleteTodo(prev, id);
      console.log('before ids:', prev.map((todo) => todo.id));
      console.log(
        "after ids:",
        next.map((todo) => todo.id)
      );
      return next;
    });
  };

  

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white p-4 sm:p-6 rounded shadow-md">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center text-black">
          Todo List
        </h1>
        <TodoForm
          onSubmit={editingTodo ? handleUpdate : handleAddTodo}
          existingTodo={editingTodo}
          onCancel={() => setEditingTodo(null)}
        />
        <TodoList todos={todos} onEdit={setEditingTodo} onDelete={handleDelete} />
      </div>
    </main>
  );
}
