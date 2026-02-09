// import React, { useEffect, useState } from 'react'
// import axios from "axios"
// const ApiAxios = () => {
//     const [post,setPost]=useState([]);
//     const [loading,setLoading]=useState(true);
//     const[error,setError]=useState(null);
//     useEffect(()=>{
//         axios
//         .get("https://jsonplaceholder.typicode.com/posts")
// .then((res)=>{
//     setPost(res.data);
//     setLoading(false);
// })
// .catch((err)=>{
//     setError("Something went error");
//     setLoading(false);

// })
//     },[])
//     if(loading) return <h3>Loading......</h3>
//     if(error) return <h3>{error}</h3>
//     return (
//     <div>
//         <h3>
//             Post List
//         </h3>
//         <ul>
//             {
//                 post.map((item)=>{
//                     return(
//                     <li key={item.id}>
//                         <strong>
//                             {item.title}
//                         </strong>
//                         <p>
//                             {item.body}
//                         </p>
//                     </li>
//                     )
//                 })
//             }
//         </ul>
      
//     </div>
//   )
// }

// export default ApiAxios



import React, { useEffect, useState } from 'react'
import axios from "axios"

const ApiAxios = () => {
  const [post, setPost] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true); // 👈 API start
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setPost(res.data);
        setLoading(false); // 👈 API done
      })
      .catch((err) => {
        console.log(err);
        setError("Something went wrong");
        setLoading(false);
      });
  }, []);

  if (loading) return <h3>Loading.....</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div>
      <h3>Axios List</h3>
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

export default ApiAxios;
