import './App.css'
import Card from './components/Cards'
import Button from './components/Button'
import { useState } from 'react'

function App() {
   const [cnt, setCnt] = useState(0);
   const [name,setName] = useState("");
   function handleclick(){
    setCnt(cnt+1);
   }
  return (
    
     
    <div>
      <Button incr = {handleclick} 
      text="click me" name= {name } setName = {setName}>
      <h1>{name} clicked {cnt} times</h1>
      </Button>
      <Button incr = {handleclick} 
      text="click me" name= {name } setName = {setName}>
      <h1>{name} clicked {cnt} times</h1>
      </Button>
     {/* <Card name="adarsh">
     <h1>Best web dev course</h1>
      <p className="p1">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
     <p className="p2">Lorem ipsum dolor sit amet.</p>
     </Card>
    <Card>
      Heloo adarsh kumar
    </Card>
    <Card children="Maine ek children hu">

    </Card> */}
    </div>
  )
}

export default App
