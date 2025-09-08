use axum;

#[tokio::main]
async fn main() {

    let app = axum::Router::new()
        .route("/todos", axum::routing::get(get_todos))
        .route("/todos", axum::routing::post(post_todos))
        .route("/todos/:id", axum::routing::patch(patch_todos))
        .route("/todos/:id", axum::routing::delete(delete_todos));

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

async fn get_todos() {

}

async fn post_todos() {

}

async fn patch_todos() {

}

async fn delete_todos() {

}