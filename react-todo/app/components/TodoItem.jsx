'use client';
import { useState } from "react";

export default function TodoItem({ todo, toggleTodo, editTodo, deleteTodo }) {

    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);

    const handleStartEdit = () => setIsEditing(true);

    const handleSaveEdit = () => {
        const trimmedTitle = editTitle.trim();
        if (trimmedTitle) editTodo(todo.id, trimmedTitle);
        setIsEditing(false);
    };

    const handleCancelEdit = () => {
        setEditTitle(todo.title);
        setIsEditing(false);
    };

    return <div className="
            bg-gray-50 border border-gray-100
            flex justify-between items-center
            p-3 m-1 rounded-lg shadow-sm
            hover:shadow-md transition
        ">
        {!isEditing && (
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 cursor-pointer"
                />
                <span className={
                    todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                }>
                    {todo.title}
                </span>
            </div>
        )}

        {isEditing && (
            <input
                className="border-2 border-green-200 p-2 rounded-lg outline-none"
                type="text"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                onKeyUp={e => {
                    if(e.key === 'Enter') handleSaveEdit();
                }}
            />
        )}

        <div className="flex gap-3">
            {isEditing ? (
                <>
                    <button
                        className="text-green-600 font-semibold cursor-pointer hover:text-green-800 transition duration-75"
                        onClick={handleSaveEdit}
                    >Save</button>

                    <button
                        className="text-red-600 font-semibold cursor-pointer hover:text-red-800 transition duration-75"
                        onClick={handleCancelEdit}
                    >Cancel</button>
                </>
            ) : (
                <>
                    <button
                        className="text-green-600 font-semibold cursor-pointer hover:text-green-800 transition duration-75"
                        onClick={handleStartEdit}
                    >Edit</button>

                    <button
                        className="text-red-600 font-semibold cursor-pointer hover:text-red-800 transition duration-75"
                        onClick={() => deleteTodo(todo.id)}
                    >Delete</button>
                </>
            )}
        </div>
    </div>
}
