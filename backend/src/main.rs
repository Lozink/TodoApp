use lazy_static::lazy_static;
use serde::Serialize;
use uuid::Uuid;
use std::sync::Mutex;
use http::Method;

use axum::{extract::Path, routing, serve, Json, Router};
use tower_http::cors::{CorsLayer, Any};

use backend::{CreateTodo, DeleteTodo, PatchTodo, Todo};

lazy_static! {
    #[derive(Serialize)]
    static ref TODO_ARRAY: Mutex<Vec<Todo>> = Mutex::new(vec![]);
}

#[tokio::main]
async fn main() {
    let cors = CorsLayer::new()
    .allow_methods([Method::GET, Method::POST, Method::PATCH, Method::DELETE])
    .allow_headers(Any)
    .allow_origin(Any);  

    let app = Router::new()
        .route("/todos", routing::get(get_todos))
        .route("/todos", routing::post(post_todos))
        .route("/todos/{id}", routing::patch(patch_todos))
        .route("/todos/{id}", routing::delete(delete_todos))
        .layer(cors);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3001").await.unwrap();
    serve(listener, app).await.unwrap();
}

async fn get_todos() -> String {
    return serde_json::to_string::<Vec<Todo>>(TODO_ARRAY.lock().unwrap().as_ref()).unwrap();
}

async fn post_todos(Json(body): Json<CreateTodo>) -> Json<Todo>{
    let new_todo = Todo::new_from_create_todo(Uuid::new_v4(), body);
    TODO_ARRAY.lock().unwrap().push(new_todo.clone());
    return Json(new_todo);
}

async fn patch_todos(Path(todo_id): Path<Uuid>, Json(body): Json<PatchTodo>) -> Json<Todo> {
    let index = TODO_ARRAY.lock().unwrap().iter().position(|todo| *todo.id() == todo_id).unwrap();
    TODO_ARRAY.lock().unwrap().get_mut(index).unwrap().modify_from_patch_todo(body);
    return Json(TODO_ARRAY.lock().unwrap().get(index).unwrap().clone());
}

async fn delete_todos(Path(todo_id): Path<Uuid>) -> Json<DeleteTodo<'static>> {
    let index = TODO_ARRAY.lock().unwrap().iter().position(|todo| *todo.id() == todo_id).unwrap();
    TODO_ARRAY.lock().unwrap().remove(index);
    return Json(DeleteTodo{text: "Todo deleted successfully"});
}
