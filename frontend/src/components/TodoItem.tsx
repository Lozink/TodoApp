import '../styles/App.css';


function TodoItem({id, text, completed, onChange, onClick} : {id: string, text: string, completed: boolean, onChange: React.ChangeEventHandler<HTMLInputElement>, onClick: React.MouseEventHandler<HTMLButtonElement>}) {
    return (
        <div>
            <input className="peer" type="checkbox" value={id} onChange={onChange} defaultChecked={completed} />
            <label className="peer-checked:line-through peer-checked:text-gray-600" htmlFor="checkbox">{id} {text} {completed}</label>
            <button value={id} onClick={onClick}>Delete</button>
        </div>
    )
}

export default TodoItem;
