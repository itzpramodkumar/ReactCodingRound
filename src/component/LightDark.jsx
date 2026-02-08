import React, { useState } from 'react'

const LightDark = () => {
    const [dark,setDark]=useState(false);

  return (
    <div
    
    style={{
height:"100vh",width:"100vw",backgroundColor:dark?"#000":"#fff",
color:dark?"#fff":"#000",
display:"flex",
justifyContent:"center",
alignItems:"center",
flexDirection:"column"

    }}
    >
        <h2>
            {dark?"Dark Mode":"Light Mode"}
        </h2>


        <button onClick={()=>setDark(!dark)}>
            Switch to {dark?"Light":"Dark"} Mode
        </button>
      


    </div>
  )
}

export default LightDark
