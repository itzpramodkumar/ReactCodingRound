import React, { useEffect, useState } from 'react'

const ApiFetch = () => {
  const [post, setPost] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPost(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h3>Post List</h3>
      <ul>
        {post.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApiFetch;



// import React, { useEffect, useState } from 'react'

// const ApiFetch = () => {
//   const[post , setPost]=useState([])
//   useEffect(()=>{
// fetch("https://jsonplaceholder.typicode.com/posts")
// .then(res=>res.json())
// .then(data=>setPost(data))
// .catch(err=>console.log(err));
//   },[])

//   return (
//     <div>
//       <h1>This is my Api testing page</h1>
//       <ul>
//         {
//           post.map((item)=>{
//             <li key={item.id}>
//               <strong>{item.title}</strong>
//               <p>{item.body}</p>
//               </li>

//           })
//         }
//       </ul>
      
//     </div>
//   )
// }

// export default ApiFetch;