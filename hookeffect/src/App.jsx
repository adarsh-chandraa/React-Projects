import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import Logercomponents from "./assets/Logercomponents.jsx"
import Timercomponents from "./assets/Timercomponents.jsx"
import DataFetcher from './assets/DataFetcher.jsx'
import ResizeComponent from './assets/ResizeComponent.jsx'
import MultiEffectComponent from './assets/MultiEffectComponent.jsx'

function App() {
  const[count,setCount]= useState(0);
  const[total,setTotal] = useState(1);
  // first - side eeffect function 
  // second - clean up function 
  //  third - comma seperated dependencies list 
  
  // varation:1
  // runs on every render
  // useEffect(()=>{
  //   alert("i will run on each reneder")
  // })
  

  //  vration:2
  // runs on the first render only

  // useEffect(()=>{
  //     alert("i will run on first 1st render only");
  // },[])
    

  // variation 3:
  //run every time when count will increase
  // useEffect(()=>{
  //     alert("i am alert from 3rd variation");
  // },[count])
  

  // varaiation 4: multiple depencies show any of count or taoal is updated
  // useEffect(()=>{
  //     alert("i am alert from 4th variation");
  // },[count,total])
  // function handleclick(){
  //   setCount(count+1);
  // }
  // function handleclicktotal(){
  //   setTotal(total+1);
  // }
   

  // // varation 5:
  // // iss baar let's add clenup function

  // useEffect(()=>{
  //   alert("Count is upadated")
  //   return()=>{
  //     alert("count is un mounted from count")
  //   }
  // },[count])
   
  
  

  return (
   <div>
    {/* <button onClick={handleclick}>Click me</button>
    <br />
    Count is :{count}
    <br />
    <button onClick={handleclicktotal}>update total</button>
    <br />
    total is :{total} */}
    <Logercomponents/>
    {/* <Timercomponents/> */}
    <DataFetcher/>
    <ResizeComponent/>
    
    <MultiEffectComponent/>
    </div>
  )
}

export default App
