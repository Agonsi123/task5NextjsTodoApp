// Store API url in a variable (Cache)
const apiUrl = "https://jsonplaceholder.typicode.com/todos";


// Handle fetch from API
export const getTodos = async () => {
    const res = await fetch(`${apiUrl}?_limit=4`);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
};

// Handle local CRUD for todos
export const createTodo = (todos, newTodo) => {
    return [...todos, { ...newTodo, id: Date.now(), userCreated: true}];
};

export const upDateTodo = (todos, updatedTodo) => {
    const id = String(updatedTodo.id);
    return todos.map((todo) => (String(todo.id) === id ? { ...todo, ...updatedTodo } : todo));
};

export const deleteTodo = (todos, idToDelete) => {
    const id = String(idToDelete);
    return todos.filter((todo) => String(todo.id) !== id);
};

// export async function getTodoById(id) {
//     const res = await fetch(`${apiUrl}/${id}`);
//     return res.json();
// };

