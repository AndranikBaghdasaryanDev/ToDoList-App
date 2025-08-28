import { ToDoItem } from "./ToDoItem"

export const List = ({items,deleteToDo,cancleCompleted}) => {
    return <>
        <div className="list">
            {
                items.map(todo => <ToDoItem key={todo.id} todo={todo} deleteToDo={deleteToDo} cancleCompleted={cancleCompleted}/>)
            }
        </div>
    </>
}