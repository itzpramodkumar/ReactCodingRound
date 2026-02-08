import React, { useState } from 'react'

const Todo = () => {
    const[task,setTask]=useState("");
    const[todos,setTodos]=useState([]);
    const addTodo=()=>{
        setTodos([...todos,task]);
        setTask("")
    }
  return (
    <div>
      <input type="text" onChange={(e)=>setTask(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((t,index)=>(
            <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

export default Todo
