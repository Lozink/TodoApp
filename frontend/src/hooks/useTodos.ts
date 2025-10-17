import { useQuery, useMutation } from '@tanstack/react-query'
import { getTodos, postTodo, patchTodo, deleteTodo } from '../api/todos'


export function useTodos() {
    return useQuery({
        queryKey: ['todos'],
        queryFn: getTodos,
    })
}

export function usePostTodo() {
    return useMutation({
        mutationFn: postTodo,
    })
}

export function usePatchTodo() {
    return useMutation({
        mutationFn: patchTodo,
    })
}

export function useDeleteTodo() {
    return useMutation({
        mutationFn: deleteTodo
    })
}
