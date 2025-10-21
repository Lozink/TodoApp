import React, { useState } from 'react';


function TodoItem({onSubmit}: {onSubmit: React.FormEventHandler<HTMLFormElement>}) {
    const [todoText, setTodoText] = useState('');

    const onChange = function(event: React.ChangeEvent<HTMLInputElement>) {
        setTodoText(event.target.value);
    };

    return (
        <>
            <h1>+</h1>
            <form action='' onSubmit={onSubmit}>
                <input type='text' onChange={onChange}/>
                <input type='submit' disabled={todoText.length === 0}/>
            </form>
        </>
    )
}

export default TodoItem;
