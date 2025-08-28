export const ToDoItem = ({todo,deleteToDo, cancleCompleted}) => {
    return <div className={todo.completed ? "done" : ""}>
        <p>{todo.text}</p>
        <button onClick={() => deleteToDo(todo.id)}>delete</button>
        <button onClick={() => cancleCompleted(todo.id)}>{todo.completed ? "cancle" : "completed"}</button>
    </div>
}   