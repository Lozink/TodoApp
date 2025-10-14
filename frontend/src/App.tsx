import './App.css'
import TodoForm from './TodoForm.tsx'
import TodoItem from './TodoItem.tsx'

const Todo = {
    id: 1,
    text: 'Buy milk',
    completed: true,
}


function App() {

  return (
    <>
      <TodoForm/>
      <TodoItem id={Todo.id} text={Todo.text} completed={Todo.completed}/>
    </>
  )
}

export default App
