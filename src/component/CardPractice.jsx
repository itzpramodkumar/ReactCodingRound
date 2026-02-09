import React from 'react'
import { useState } from 'react'
const CardPractice = () => {
    const [cards]=useState(
        [
            {
                id:1,
                title:"React",
                desc:"RontEnd library for building Ui",
            },
            {
                id:2,
                title:"Node.js",
                desc:"BackEnd runtime environment",
            },
            {
                id:3,
                title:"MongoDb",
                desc:"NoSql database",
            },
            {
                id:4,
                title:"Express",
                desc:"BackEnd framework for node js"
            },
            {
                id:5,
                title:"Html",
                desc:"This is Html section"
            },
 {
                id:6,
                title:"React",
                desc:"RontEnd library for building Ui",
            },
            {
                id:7,
                title:"Node.js",
                desc:"BackEnd runtime environment",
            },
            {
                id:8,
                title:"MongoDb",
                desc:"NoSql database",
            },
            {
                id:9,
                title:"Express",
                desc:"BackEnd framework for node js"
            },
            {
                id:10,
                title:"Html",
                desc:"This is Html section"
            },

        ]
    )
  return (
    <div style={{padding:"20px"}}>
        <h2>Card Practice (Array + Map)</h2>
      <div style={{display:"flex" ,gap:"15px",flexWrap:"wrap"}}>
{
    cards.map((item)=>{
        return(
        <div key={item.id} 
        
        style={{border:"1px solid #ccc",borderRadius:"8px",padding:"15px",width:"200px",boxShadow:"2px 2px 10px rgba(0,0,0,0.1)"}}
        
        >
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <button>Read More</button>

        </div>
        )
    })
}
      </div>
    </div>
  )
}

export default CardPractice
