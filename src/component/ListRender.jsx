import React from 'react'
const user=["Ram","Shyam","Mohan"];
const ListRender = () => {
 
  return (
    <div>
      <ul>
        {
            user.map((user,index)=>(
                <li key={index}>{user}</li>
            ))
        }
      </ul>
    </div>
  )
}

export default ListRender
