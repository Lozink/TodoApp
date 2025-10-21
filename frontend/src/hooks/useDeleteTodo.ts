import { useMutation } from '@tanstack/react-query';

import { deleteTodo } from '../api/todos';
import { queryClient, type Todo } from '../main';


function useDeleteTodo() {
    return useMutation({
        mutationFn: deleteTodo,
        onMutate: async (deleteTodo) => {
            await queryClient.cancelQueries({ queryKey: ['todos'] });
            const previousTodos = queryClient.getQueryData(['todos']);
            queryClient.setQueryData(['todos'], (old: Array<Todo>) => old?.filter((todo: Todo) => todo.id != deleteTodo.id));
            return { previousTodos };
        },
        onError: (_err, _newTodo, context) => {
            queryClient.setQueryData(['todos'], context?.previousTodos);
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] });
        }
    })
}

export default useDeleteTodo;
