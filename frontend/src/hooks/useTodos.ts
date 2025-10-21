import { useQuery } from '@tanstack/react-query';

import { getTodos } from '../api/todos';


function useTodos() {
    return useQuery({
        queryKey: ['todos'],
        queryFn: getTodos,
    })
}

export default useTodos;
