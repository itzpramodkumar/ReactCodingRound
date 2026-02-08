import React, { useState } from 'react'

const ShowInputText = () => {
    const [text,setText]=useState("");
     
  return (
    <div>
      
      <input type="text" placeholder='Type here'
      value={text} onChange={(e)=>setText(e.target.value)} />
     <h2>{text}</h2>
    </div>
  
  )
}

export default ShowInputText
