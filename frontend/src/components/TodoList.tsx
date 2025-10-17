import { useQueryClient } from '@tanstack/react-query';

import TodoForm from './TodoForm'
import TodoItem from "./TodoItem"
import { useTodos, usePostTodo, usePatchTodo, useDeleteTodo } from '../hooks/useTodos'


interface Todo {
    id: number,
    text: string,
    completed: boolean,
};

function TodoList() {
    const queryClient = useQueryClient();

    const { data, error, isSuccess, isPending, isError } = useTodos();

    const postTodoMutation = usePostTodo();
    const patchTodoMutation = usePatchTodo();
    const deleteTodoMutation = useDeleteTodo();

    const onAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        postTodoMutation.mutate({text: event.currentTarget.value});
        return postTodoMutation.isSuccess && queryClient.invalidateQueries({queryKey: ['todos']});
    };

    const onCheckTodo = (event: React.ChangeEvent<HTMLInputElement>) => {
        const todo = data.find((todo: Todo) => todo.id=Number(event.currentTarget.value));
        todo.completed = !todo.completed;
        patchTodoMutation.mutate({id: todo.id, text: todo.text, completed: todo.completed})
    };

    const onDeleteTodo = (event: React.MouseEvent<HTMLButtonElement>) => {
        deleteTodoMutation.mutate({id: Number(event.currentTarget.value)});
        return deleteTodoMutation.isSuccess && queryClient.invalidateQueries({queryKey: ['todos']});
    };

    const listItems = data.map((todo: Todo) =>
        <li key={todo.id}>
            <TodoItem id={todo.id} text={todo.text} completed={todo.completed} onChange={onCheckTodo} onClick={onDeleteTodo}/>
        </li>
    );

    return (
        <>
            <h1>My todos</h1>
            {isSuccess && <h2>{data.filter((todo: Todo) => todo.completed == true).length}/{data.length} completed</h2>}
            <TodoForm onSubmit={onAddTodo}/>
            <div>
                {isPending && <span>Loading...</span>}

                {isError && <span>Error: {error.message}</span>}

                {isSuccess && (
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
