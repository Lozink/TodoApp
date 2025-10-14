import './App.css';


function TodoItem({id, text, completed} : {id: number, text: string, completed: boolean}) {
    
    async function onToggle() {
        completed = !completed;
        console.log(completed);
        await modifyTodo(id, text, completed);
    }

    async function onDelete() {
        console.log(id);
        await deleteTodo(id);
    }

    return (
        <div>
            <input className="peer" type="checkbox" onChange={onToggle} defaultChecked={completed} />
            <label className="peer-checked:line-through peer-checked:text-gray-600" htmlFor="checkbox">{text}</label>
            <button onClick={onDelete}>Delete</button>
        </div>
    )
}

function modifyTodo(id: number, text: string, completed: boolean) {
    const patchTodo = {
        text: text,
        completed: completed
    }
    fetch(`http://localhost:3001/todos/?id=${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'Application/JSON',
        },
        body: JSON.stringify(patchTodo),
    })
    .then((response) => response.json())
    .then((response) => console.log(response));
}

function deleteTodo(id: number) {
    fetch(`http://localhost:3001/todos/?id=${id}`, {
        method: 'DELETE'
    })
    .then((response) => response.json())
    .then((response) => console.log(response));
}

export default TodoItem
