import { useMutation } from '@tanstack/react-query';

import { patchTodo } from '../api/todos';
import { queryClient, type Todo } from '../main';


function usePatchTodo() {
    return useMutation({
        mutationFn: patchTodo,
        onMutate: async (patchTodo) => {
            await queryClient.cancelQueries({ queryKey: ['todos'] });
            const previousTodos = queryClient.getQueryData(['todos']);
            queryClient.setQueryData(['todos'], (old: Array<Todo>) => {
                const todoIndex = old.findIndex(todo => todo.id == patchTodo.id);
                old[todoIndex].text = patchTodo.text;
                old[todoIndex].completed = patchTodo.completed;
            });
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

export default usePatchTodo;
