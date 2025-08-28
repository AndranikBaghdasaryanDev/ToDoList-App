import { useState } from "react"
export const ToDoFilter = ({handelerList}) => {
    const filter = ['all','active','completed']
    const [active,setActive] = useState('all')
    const fn = (btn) => {
        setActive(btn)
        handelerList(btn)
    }
    return <>
        <h2>ToDoFilter:</h2>
        {
            filter.map(btn => 
                <button
                    onClick={() => fn(btn)}
                    style={
                        {
                            fontSize:"25px",
                            backgroundColor: active === btn ? "green" : "white"
                        }
                    }
                >
                {btn}    
                </button>    
            )
        }
    </>
}