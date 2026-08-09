import React, { useEffect, useState } from 'react'

function DataFetcher(){
 const[data,setData] = useState(true);
 const[loading,setLoading] = useState(true);
  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response=>response.json())
    .then(data=>{
        setData(data);
        setLoading(false);
    });
  },[])  ;
//   it will run 1st render
  return (
    <div>
      {loading ?(
        <h1>Loding...</h1>
      ):(
        <ul>
            {data.map(post=>(
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
      )}
    </div>
  )
}

export default DataFetcher
