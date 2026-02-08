import React, { useState } from 'react'

const TextChange = () => {
    const  [text,setText]=useState("Hello World");
    const change=()=>{
        setText("Text Change");
    }
      return (
    <div>
      <h1>
        this is my Text change 
      </h1>

      <h2>{text}</h2>

<button onClick={change}>Change Text</button>


    </div>
  )
}

export default TextChange
