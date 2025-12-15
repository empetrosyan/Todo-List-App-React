'use client';
import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleTodo, editTodo, deleteTodo }) {

    return <div className="TodoList">
        {
            todos.map(todo => <TodoItem
                key={todo.id}
                todo={todo}
                toggleTodo={toggleTodo}
                editTodo={editTodo}
                deleteTodo={deleteTodo}
            />)
        }
    </div>
}