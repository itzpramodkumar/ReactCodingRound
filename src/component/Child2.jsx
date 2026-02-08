import React, { useState } from 'react'

const Child2 = ({sendData}) => {
    const [input ,setInput]=useState("");
  return (
    <div>

        <h3>
            Child Component
        </h3>
        <input type="text" onChange={(e)=>setInput(e.target.value)} />
    
     <button onClick={()=>{
        sendData(input)
     }}>Submit</button>


    </div>
  )
}

export default Child2
