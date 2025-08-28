import { useState } from "react"
import { AddToDo } from "./AddToDo"
import { List } from "./List"
import { ToDoFilter } from "./ToDoFilter"

let flag = 1
let todos2 = []
export const ToDoList = () => {
    const [todos,setTodos] = useState([
        {id:101, text:"Read a book", completed:false},
        {id:102, text:"RDo workout", completed:true},
        {id:103, text:"Read a book", completed:false}
    ])
    {
        if(flag == 1){
            todos2 = [...todos]
        }
    }
    const handelerList = filterText =>{
        if(filterText == "completed"){
            flag = 0
            setTodos(todos2.filter(todo => todo.completed === true))
        }
        else if(filterText == 'all'){ 
            setTodos(todos2)
        }
        else if (filterText == 'active'){
            flag = 0
            setTodos(todos2.filter(todo => todo.completed === false))
        }
    }
    const addToDo = text => {
        flag = 1
        setTodos([...todos2,{text,completed:false,id:Date.now()}])
    }
    const deleteToDo = id => {
        flag = 1    
        setTodos(todos2.filter(todo => todo.id != id))
    }
    const cancleCompleted = id => {
        setTodos(todos2.map(todo => todo.id === id ? {...todo,completed: todo.completed ? false : true }: todo))
        flag = 1
    }
    return <>
        <AddToDo
            addToDo={addToDo}
        />
        <ToDoFilter handelerList={handelerList}/>
        <List
            items={todos}
            deleteToDo={deleteToDo}
            cancleCompleted={cancleCompleted}
        />
    </>
}