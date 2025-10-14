import { useEffect, useState } from 'react';
import TodoForm from './TodoForm'
import TodoItem from "./TodoItem"


const todoList = [
    {
        id: 1,
        text: "Buy milk",
        completed: true,
    },
    {
        id: 2,
        text: "Do chores",
        completed: true,
    },
    {
        id: 3,
        text: "Kiss Bhrol",
        completed: false,
    },
]

function TodoList() {
    const [status, setStatus] = useState("fetching")

    useEffect(() => {
        setStatus("fetching")
        // getTodos().then((response) => console.log(response));
        setStatus("fetched")
    }, [])

    const listItems = todoList.map((todo) =>
        <li key={todo.id}>
            <TodoItem id={todo.id} text={todo.text} completed={todo.completed}/>
        </li>
    );

    return (
        <>
            <h1>My todos</h1>
            <h2>{todoList.filter(todo => todo.completed == true).length}/{todoList.length} completed</h2>
            <TodoForm/>
            <div>
                { status == "fetching" && <p>Fetching...</p>  }
                { todoList.length == 0 ? (
                    <p>No todos yet.</p>
                ) : (
                    <ul>{listItems}</ul>
                )}
            </div>
        </>
    )
}

async function getTodos() {
    const response = await fetch(`http://localhost:3001/todos/`, {
        method: 'GET'
    });
    return await response.json();
}

export default TodoList
