use serde::{Serialize, Deserialize};
use uuid::Uuid;

#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct Todo {
    id: Uuid,
    text: String,
    completed: bool,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct CreateTodo {
    text: String,
}

#[derive(Serialize, Deserialize, Debug)]
pub struct  PatchTodo {
    text: String,
    completed: bool,
}

#[derive(Serialize)]
pub struct DeleteTodo<'a> {
    pub text: &'a str,
}

impl Todo {
    pub fn new_from_create_todo(id: Uuid, create_todo: CreateTodo) -> Todo {
        Todo { id: id, text: create_todo.text, completed: false }
    }

    pub fn modify_from_patch_todo(&mut self, patch_todo: PatchTodo) {
        self.text = patch_todo.text;
        self.completed = patch_todo.completed;
    }

    pub fn id(&self) -> &Uuid {
        &self.id
    }
}