import React, { useState } from 'react';

function TodoItem() {
    const [todoText, setTodoText] = useState('');
    const [status, setStatus] = useState('typing');

    async function handleSubmit(event: React.FormEvent<EventTarget>) {
        event.preventDefault();
        setStatus('submitting');
        await addTodo(todoText);
        setTodoText('typing');
    }

    const handleInput = function(event: React.ChangeEvent<HTMLInputElement>) {
        setTodoText(event.target.value);
    }

    return (
        <>
            <h1>+</h1>
            <form action='' onSubmit={handleSubmit}>
                <input type='text' name='todoText' onChange={handleInput}/>
                <input type='submit' disabled={
                    todoText.length === 0 || 
                    status === 'submitting'}/>
            </form>
        </>
    )
}

function addTodo(todoText: string) {
    const createTodo = {
        text: todoText,
    };
    fetch('http://localhost:3001/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'Application/JSON',
        },
        body: JSON.stringify(createTodo),
    })
    .then((response) => response.json())
    .then((response) => console.log(response));
}

export default TodoItem