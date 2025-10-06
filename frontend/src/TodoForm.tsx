import React, { useState } from 'react';

function TodoItem() {
    const [value, setValue] = useState('')

    async function handleSubmit(event: React.FormEvent<EventTarget>) {
        event.preventDefault();
        await addTodo(value);
    }

    const inputHandler = function(event: React.ChangeEvent<HTMLInputElement>) {
        setValue(event.target.value);
    }

    return (
        <>
            <h1>+</h1>
            <form action="" onSubmit={handleSubmit}>
                <input type="text" name="value" id="submit"  onChange={inputHandler}/>
                <input type="submit" value="Submit" />
            </form>
        </>
    )
}

function addTodo(value: string) {
    const createTodo = {
        text: value,
    };
    fetch("http://localhost:3001/todos", {
        method: "POST",
        headers: {
            "Content-Type": "Application/JSON",
        },
        body: JSON.stringify(createTodo),
    })
    .then((response) => response.json())
    .then((response) => console.log(response))
}

export default TodoItem