import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function handleClick(){
    alert("I am clicked");
  }
  function handleMouseOver(){
    alert("I am clicked");
  }
  function handleChange(e){
    console.log("Input mein val change hui hai",e.target.value);
  }

  function handleSubmit(e){
    e.preventDefault();
    //  i am writin custom behavior
    alert("Kr du submit kay form ko");
  }
  return (
   <div className='cont'>
    {/* <p onMouseOver={handleMouseOver} className='p1'>
      I am a para
    </p>
    <button onClick={handleClick}>
      click me
    </button>
     <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleChange} />
      <button type='submit'>submit</button>
     </form> */}
      {/* imediate  invovke mt krna like onClick{alert("i am clicked")}*/}
     <button onClick={()=>alert("button click hua hai")}>
      Click me
     </button>
   </div>
  )
}

export default App
