import React ,{useState} from 'react'
import "./Counter.css"
const Counter = () => {
     const [cnt,setcnt] = useState(0);
  return (
    <div className="counter-container">
        <p id='para'>You have clicked {cnt} times</p>
        <button id='btn' onClick={()=>setcnt(cnt+1)}>Click me</button>
    </div>
  )
}

export default Counter

