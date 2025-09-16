use serde::{Serialize, Deserialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct Todo {
    id: usize,
    text: String,
    completed: bool,
}

#[derive(Serialize, Deserialize)]
pub struct CreateTodo {
    text: String,
}

#[derive(Serialize, Deserialize)]
pub struct  PatchTodo {
    text: String,
    completed: bool,
}

#[derive(Serialize)]
pub struct DeleteTodo<'a> {
    pub text: &'a str,
}

impl Todo {
    pub fn new(id: usize, text: String) -> Todo {
        Todo { id: id, text: text, completed: false }
    }

    pub fn new_from_create_todo(id: usize, create_todo: CreateTodo) -> Todo {
        Todo { id: id, text: create_todo.text, completed: false }
    }

    pub fn modify(&mut self, text: String, completed: bool) {
        self.text = text;
        self.completed = completed;
    }

    pub fn modify_from_patch_todo(&mut self, patch_todo: PatchTodo) {
        self.text = patch_todo.text;
        self.completed = patch_todo.completed;
    }
}