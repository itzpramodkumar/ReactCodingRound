import React, { useState } from 'react'

const ColorChange = () => {
    const[color,setColor]=useState("white");
  return (
    <div style={{background:color,height:"100vh" ,width:"100vh"}}>
        <button  onClick={()=>setColor("red")}>red</button>
        <button onClick={()=>setColor("blue")}>blue</button>
    
      
    </div>
  )
}

export default ColorChange
