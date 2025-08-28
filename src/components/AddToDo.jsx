import {useState } from "react"

export const AddToDo = ({addToDo}) => {
    const [text,setText] = useState("")
    const [error,setError] = useState("")
    const handleSave = () => {
        if(!text.trim()){
            return setError("please fill the text")
        }
        setError("")
        addToDo(text)
        setText("")
    }
    return <>
        <p>Add todo</p>
        {error && <p style={{color:"red"}}>{error}</p>}
        <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleSave} >save</button>
    </>
}