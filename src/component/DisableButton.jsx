import React, { useState } from 'react'

const DisableButton = () => {
    const[disabled,setDisabled]=useState(false);

  return (
    <div>
      <h1>
        Thiis is my disable button Page
      </h1>

      <button disabled={disabled} onClick={()=>{
        setDisabled(true)
      }}>
        Submit
      </button>



    </div>
  )
}

export default DisableButton
