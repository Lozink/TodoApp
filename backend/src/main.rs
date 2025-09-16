use lazy_static::lazy_static;
use serde::Serialize;
use std::sync::Mutex;

use axum::{extract::Path, routing, serve, Json, Router};

use backend::{CreateTodo, DeleteTodo, PatchTodo, Todo};

lazy_static! {
    #[derive(Serialize)]
    static ref TODO_ARRAY: Mutex<Vec<Todo>> = Mutex::new(vec![]);
}

#[tokio::main]
async fn main() {

    let app = Router::new()
        .route("/todos", routing::get(get_todos))
        .route("/todos", routing::post(post_todos))
        .route("/todos/{:id}", routing::patch(patch_todos))
        .route("/todos/{:id}", routing::delete(delete_todos));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await.unwrap();
    serve(listener, app).await.unwrap();
}

async fn get_todos() -> String {
    return serde_json::to_string::<Vec<Todo>>(TODO_ARRAY.lock().unwrap().as_ref()).unwrap();
}

async fn post_todos(Json(body): Json<CreateTodo>) -> Json<Todo>{
    let new_todo = Todo::new_from_create_todo(TODO_ARRAY.lock().unwrap().len(), body);
    TODO_ARRAY.lock().unwrap().push(new_todo);
    return Json(TODO_ARRAY.lock().unwrap().last().unwrap().clone());
}

async fn patch_todos(Path(todo_id): Path<usize>, Json(body): Json<PatchTodo>) -> Json<Todo> {
    TODO_ARRAY.lock().unwrap().get_mut(todo_id).unwrap().modify_from_patch_todo(body);
    return Json(TODO_ARRAY.lock().unwrap().get(todo_id).unwrap().clone());
}

async fn delete_todos(Path(todo_id): Path<usize>) -> Json<DeleteTodo<'static>> {
    TODO_ARRAY.lock().unwrap().remove(todo_id);
    return Json(DeleteTodo{text: "Todo deleted successfully"});
}
