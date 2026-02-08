import { useState } from "react";

const ShowText = () => {
    const [text,setText]=useState("");
  return (
    <div>
        <input type="text"onChange={(e)=>{setText(e.target.value)}} />
          <h1>
            {text}
          </h1>
    </div>
  )
}

export default ShowText
