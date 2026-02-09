import React from 'react'

const Todo3 = () => {
    const[task,setTask]=useState("");
    const[todos,setTodos]=useState([]);
    const[editIndex,setEditIndex]=useState(null);
    const[editText,setEditText]=useState("");
    const add=()=>{
        setTodos([...todos,task]);
        setTask("");

    }
    const khatam=()=>{
        const newTodos=([...todos]);
        newTodos.pop();
        setTodos(newTodos);
    }
    
    // Start Edit
    const startEdit=(index)=>{
        setEditIndex(index);
        setEditIndex(todos[index].text);
    }
    // Save Edit
    const saveEdit=(index)=>{
        const newTodos=todos.map((todo,i)=>{
            i===index ? {...todo,text:editText}:todo
        });
        setTodos(newTodos);
        setEditIndex(null);
        setEditText("");
    }
  return (
    <div>
        <input type="text" onChange={(e)=>setTask(e.target.value)} />
        <button onClick={add}>Add</button>
        <button onClick={khatam}>khatam</button>   
        
        <ul>
            {
                todos.map((t,index)=>{
                    <li key={index}>{t}</li>
                })
                
            }
              
        </ul>

        {/* Edit Mode */}
    </div>
  )
}

export default Todo3
