import { useState } from 'react'

import './App.css'
import Login from './components/Login.jsx'
import Logout from './components/Logout.jsx'

function App() {
  const [islogged, setLogin] = useState(true);
  
  if(!islogged){
    return(
      <Login/>
    );
  }
  
  return (
    <div>
      <h1>Welcome everyone</h1>
      <div>
        {islogged && <Logout/>}
      </div>
    </div>
  );


  //  return (
  //   <div>
  //     {islogged ? <Logout/> : <Login/>}
  //   </div>
  //  );

//   if(islogged){
//     return (
//       <Logout/>
//     );
//   }
//   else {
//     return( <Login/> );
//   }
  
}

export default App
