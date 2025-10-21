import { useMutation } from '@tanstack/react-query'

import { postTodo } from '../api/todos'
import { queryClient, type Todo } from '../main';


function usePostTodo() {
    return useMutation({
        mutationFn: postTodo,
        onMutate: async (postTodo) => {
            await queryClient.cancelQueries({ queryKey: ['todos'] });
            const previousTodos: Todo[] | undefined = queryClient.getQueryData(['todos']);
            const newTodo: Todo | undefined = previousTodos && {id: String(Date.now()), text: postTodo.text, completed: false};
            queryClient.setQueryData(['todos'], (old: Todo[]) => [...old, newTodo]);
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

export default usePostTodo;
