import React,{useState,useEffect} from 'react'

const Logercomponents = () => {
    const [count,setCount] = useState(0);

    // it will runon every render
    useEffect(()=>{
    console.log("component render or count  changed",count);
    });
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
    </div>
  )
}

export default Logercomponents
