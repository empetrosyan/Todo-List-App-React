'use client';

import { useState } from "react";
import NewTodo from "./NewTodo";
import TodoList from "./TodoList";

export default function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('all');

    const handleAddTodo = (title) => {
        const newTodo = {
            id: Date.now(),
            title,
            completed: false
        };
        setTodos(prev => [newTodo, ...prev]);
    }

    const handleToggleTodo = (id) => {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
        )
    }

    const handleDeleteTodo = (id) => {
        setTodos(prev =>
            prev.filter(todo => todo.id !== id)
        )
    }

    const handleEditTodo = (id, newTitle) => {
        setTodos(prev =>
            prev.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo)
        )
    }

    const handleFilterTodo = (value) => {
        setFilter(value);
    }

    const filteredTodos = todos.filter(todo => {
        if (filter === 'all') return true;
        if (filter === 'completed') return todo.completed;
        if (filter === 'active') return !todo.completed;
    });

    return <div className="TodoApp bg-white w-[90%] sm:w-[80%] lg:w-[70%] xl:w-[58%] mx-auto mt-20 p-6 rounded-xl shadow-lg flex flex-col justify-center">
        <NewTodo
            addTodo={handleAddTodo}
            onFilter={handleFilterTodo}
        />
        <TodoList
            todos={filteredTodos}
            toggleTodo={handleToggleTodo}
            editTodo={handleEditTodo}
            deleteTodo={handleDeleteTodo}
        />
    </div>
}
