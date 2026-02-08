import React, { useState } from 'react'


const ConditionalRendering = () => {
    const[isLoggedIn,setIsLoggedIn]=useState(false);
  return (
    <div>
      <h2>
        {isLoggedIn?"Welcome User":"Plese Login"}
      </h2>
      <button onClick={()=>{
        setIsLoggedIn(!isLoggedIn)
      }}>{isLoggedIn?"LogOut":"Login"}</button>
    </div>
  )
}

export default ConditionalRendering
