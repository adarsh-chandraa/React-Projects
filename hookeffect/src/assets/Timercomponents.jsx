import React,{useEffect,useState} from 'react'


function Timercomponents() {
 const [sec,setSec] = useState(0);

 useEffect(()=>{

    const intervalId = setInterval(()=>{
        console.log("setInterval excecuted");
        setSec(prevSec=>prevSec+1);
    },1000);

    return ()=>{
        console.log("stopped");
        clearInterval(intervalId);
    };
 },[]);
 
  return (
    <div>
      <h1>Second:{sec}</h1>
    </div>
  )
}

export default Timercomponents
