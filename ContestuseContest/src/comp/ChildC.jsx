import React,{useContext} from 'react'
import ChildA from './ChildA';
import {ThemeContext,UserContext } from '../App';
const ChildC = () => {
    const user = useContext(UserContext);
    const {theme,setTheme} = useContext(ThemeContext);

    function handleclick(){
        if(theme === 'light'){
            setTheme('dark');
        }
        else setTheme('light');
    }
  return (
    <div>
      
      <button onClick={handleclick}>
        Change theme
      </button>
       data:{user.name}
    </div>
  )
}

export default ChildC
