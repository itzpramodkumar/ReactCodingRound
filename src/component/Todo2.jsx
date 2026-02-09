 import React, { useState } from 'react'

const Todo2 = () => {
    const [task,setTask]=useState("");
    const[todos,setTodos]=useState([]);
    const add=()=>{
        setTodos([...todos,task]);
        setTask("");
    }
    const khatam=()=>{
        const newTodos=([...todos]);
        newTodos.pop();
        setTodos(newTodos)
    }
  return (
    <div>
        <input type="text" onChange={(e)=>setTask(e.target.value)} />
         <button onClick={add}>Add</button>    
         <button onClick={khatam}>khatam</button>  
         <ul>
    
                {
                    todos.map((t,index)=>(
                        <li key={index}>{t}</li>
                    ))
            }
         </ul>
    </div>
  )
}

export default Todo2
