import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment ,incrementByAmount,reset} from './Features/counterSlice'

function App() {
  const [amount, setAmount] = useState(0)
  const count = useSelector((state)=>state.counter.value);
  const dispatch = useDispatch();

   function handleIncrementClick(){
        dispatch(increment());
   }
   function handleDecrementClick(){
        dispatch(decrement());
   }
   function handleResetClick(){
         dispatch(reset());
   }
   function handleIncAmount(){
    dispatch(incrementByAmount(amount));
   }
  return (
   <div className='container'>
     <button onClick={handleIncrementClick}> + </button>
     <p>Count:{count}</p>
     <button onClick={handleDecrementClick}> - </button>
     <br />
     <button onClick={handleResetClick}> Reset </button>
     <br />
     <br />
     <input 
     type="Number" 
     value={amount}
     placeholder='Enter amount'
     onChange={(e)=>setAmount(e.target.value)}
     />
     <br />
     <button onClick={handleIncAmount}>Increment by Amount</button>

   </div>
  )
}

export default App
