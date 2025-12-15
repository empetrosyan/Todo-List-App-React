import { useState } from "react";

export default function NewTodo({ addTodo, onFilter }) {
    const [inputValue, setInputValue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedText = inputValue.trim();
        if (!trimmedText) return;
        addTodo(trimmedText);
        setInputValue('');
    }

    return <form className="NewTodo flex items-center gap-2 sm:gap-4 mb-6" onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Add new task..."
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            className=" flex-1 bg-gray-100 p-2 sm:p-3 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-200"
        />
        <button
            className=" bg-green-600 hover:bg-green-700 transition py-2 px-4 sm:py-3 sm:px-6 text-white rounded-lg shadow cursor-pointer"
            type="submit"
        >
            ADD
        </button>

        <select
            className=" bg-gray-100 py-2 px-1 sm:py-3 sm:px-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 cursor-pointer"
            onChange={e => onFilter(e.target.value)}
        >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
        </select>
    </form>
}
