import type { Todo } from '../main'; 
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import useTodos from '../hooks/useTodos';
import usePostTodos from '../hooks/usePostTodo';
import usePatchTodos from '../hooks/usePatchTodo';
import useDeleteTodos from '../hooks/useDeleteTodo';


function TodoList() {
    const query = useTodos();
    const postTodoMutation = usePostTodos();
    const patchTodoMutation = usePatchTodos();
    const deleteTodoMutation = useDeleteTodos();

    const onAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        postTodoMutation.mutate({text: (event.currentTarget.elements[0] as HTMLFormElement).value});
    };

    const onCheckTodo = (event: React.ChangeEvent<HTMLInputElement>) => {
        const todo = query.data.find((todo: Todo) => todo.id=Number(event.currentTarget.value));
        todo.completed = !todo.completed;
        patchTodoMutation.mutate({id: todo.id, text: todo.text, completed: todo.completed})
    };

    const onDeleteTodo = (event: React.MouseEvent<HTMLButtonElement>) => {
        deleteTodoMutation.mutate({id: Number(event.currentTarget.value)});
    };

    const listItems = query.data?.map((todo: Todo) =>
        <li key={todo.id}>
            <TodoItem id={todo.id} text={todo.text} completed={todo.completed} onChange={onCheckTodo} onClick={onDeleteTodo}/>
        </li>
    );

    return (
        <>
            <h1>My todos</h1>
            {query.isSuccess && <h2>{query.data.filter((todo: Todo) => todo.completed == true).length}/{query.data.length} completed</h2>}
            <TodoForm onSubmit={onAddTodo}/>
            <div>
                {query.isPending && <span>Loading...</span>}

                {query.isError && <span>Error: {query.error.message}</span>}

                {query.isSuccess && (
                    <>
                        {listItems.length == 0 ? (
                            <p>No todos yet.</p>
                        ) : (
                            <ul>{listItems}</ul>
                        )}
                    </>
                )
                }
            </div>
        </>
    )
}

export default TodoList
