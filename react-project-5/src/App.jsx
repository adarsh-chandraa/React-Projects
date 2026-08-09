
import { useState } from 'react'
import './App.css'
import Cards from './components/Crads'

function App() {
  const [name,setName] = useState("");

  return (
    <div>
      <Cards title="c1" name={name} setName = {setName}></Cards>
      <Cards title="c2" name= {name} setName={setName}></Cards>
      {/* <p>I am inside the parent container:{name}</p> */}
    </div>
  )
}

export default App
