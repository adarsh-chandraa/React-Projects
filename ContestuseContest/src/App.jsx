import { useState ,createContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ChildA from './comp/ChildA'

const ThemeContext = createContext();
const UserContext = createContext();
function App() {
   const [user, setUser] = useState({name:"Adarsh"});
   const [theme,setTheme] = useState('Light');
  return (
    <div>
      <UserContext.Provider value ={user}>
        {/* <ChildA/> */}
        <ThemeContext.Provider value= {{theme,setTheme}}>
      <div id='container' style={{backgroundColor:theme === 'light'?"beige":"black"}}>
      <ChildA/>
      </div>
      
     </ThemeContext.Provider>
     </UserContext.Provider>
     
      
    </div>
  )
}

export default App
 export {UserContext}
export {ThemeContext}
