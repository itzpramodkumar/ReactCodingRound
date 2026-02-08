import React, { useState } from 'react'
import Child2 from './Child2';

const Parent2 = () => {
    const[name,setName]=useState("");
    const handleDataFromChild=(Child2)=>{
        setName(Child2)
    }
  return (
    <div>
      <h2>Parent Componet</h2>
      <p>User Name:{name}</p>
      <Child2 sendData={handleDataFromChild}/>
    </div>
  )
}

export default Parent2
