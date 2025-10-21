import { API_URL } from "../main";


interface postTodoVariables {
    text: string,
};

interface patchTodoVariables {
  id: string,
  text: string,
  completed: boolean,
};

interface deleteTodoVariables {
    id: string,
};

export async function getTodos() {
    try {
        const response = await fetch(`${API_URL}/todos`, {
            method: 'GET',
        });
        if (!response.ok) {
            throw Error;
        }
        return await response.json();
    } catch(error) {
        console.log(error);
    };
}

export async function postTodo({text}: postTodoVariables) {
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
        console.log(error);
    }
}

export async function patchTodo({id, text, completed}: patchTodoVariables) {
    const patchTodo = {
        text: text,
        completed: completed,
    };
    try {
        const response = await fetch(`${API_URL}/todos/${id}`, {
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
        console.log(error);
    }
}

export async function deleteTodo({id}: deleteTodoVariables) {
    try {
        const response = await fetch(`${API_URL}/todos/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw Error;
        } 
        return await response.json();
    } catch(error) {
        console.log(error);
    }
}
