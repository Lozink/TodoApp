const API_URL = "http://localhost:3001";

interface createTodoVariables {
    text: string
}

interface updateTodoVariables {
  id: number;
  text: string;
  completed: boolean;
}

interface deleteTodoVariables {
    id: number
}

export async function getTodos() {
    try {
        const response = await fetch(`${API_URL}/todos/`, {
        method: 'GET'
        });
        if (!response.ok) {
            throw Error;
        } 
        return await response.json();
    } catch(error) {
        console.log(error)
    };
}

export async function postTodo({text}: createTodoVariables) {
    const postTodo = {
        text: text,
    };
    try {
        const response = await fetch(`${API_URL}/todos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'Application/JSON',
            },
            body: JSON.stringify(postTodo),
        });
        if (!response.ok) {
            throw Error;
        } 
        return await response.json();
    } catch(error) {
        console.log(error)
    }
}

export async function patchTodo({id, text, completed}: updateTodoVariables) {
    const patchTodo = {
        text: text,
        completed: completed
    };
    try {
        const response = await fetch(`${API_URL}/todos/?id=${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'Application/JSON',
            },
            body: JSON.stringify(patchTodo),
        });
        if (!response.ok) {
            throw Error;
        } 
        return await response.json();
    } catch(error) {
        console.log(error)
    }
}

export async function deleteTodo({id}: deleteTodoVariables) {
    try {
        const response = await fetch(`${API_URL}/todos/?id=${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw Error;
        } 
        return await response.json();
    } catch(error) {
        console.log(error)
    }
}