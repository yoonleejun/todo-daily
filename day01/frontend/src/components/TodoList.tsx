import React from 'react'
import type { TodoListProps } from '../App'




const TodoList = ({ todos, handleDelete, handlePatch }: TodoListProps) => {

    return (
        <div>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span
                            onClick={() => handlePatch({ id: todo.id, done: todo.done })}
                            style={{ textDecoration: todo.done ? "line-through" : "none", cursor: "pointer" }}
                        >
                            {todo.title}
                        </span>
                        <button onClick={() => handleDelete(todo.id)}>삭제</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default TodoList