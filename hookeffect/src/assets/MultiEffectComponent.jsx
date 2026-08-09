import React, { useEffect, useState } from 'react'

function MultiEffectComponent(){
    const [count,setCount] = useState(0);
    const [seconds,setSeconds] = useState(0);

    useEffect(()=>{
        console.log("Count changed:",count);
    },[count]);
    
    //side effect logic work only when count will change
    useEffect(()=>{
        const intervalId = setInterval(()=>{
            setSeconds(prevSeconds=>prevSeconds+1);
        },1000);

        return () => {
            console.log("time to stop");
            clearInterval(intervalId);
        } 
    },[]);

    // it will run on first render
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment Count</button>
      <h2>Seconds:{seconds}</h2>
    </div>

)}

export default MultiEffectComponent