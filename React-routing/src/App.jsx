import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Dashbooard from './comp/Dashboard'
import Home from './comp/Home'
import About from './comp/About'
import Nav from './comp/Nav'
import Para from './comp/Para'
import Courses from './comp/Courses'
import MockTest from './comp/MockTest'
import Reports from './comp/Reports'
import NotFound from './comp/NotFound'


const router = createBrowserRouter(
  [
    {path:"/",
      element:
      <div>
        <Nav/>
        <Home/>
      </div>
    },

    {
      path:"/about",
      element:
       <div>
        <Nav/>
        <About/>
      </div>
    },

    {path:"/dashboard",
      element:
       <div>
        <Nav/>
        <Dashbooard/>
      </div>,
      children:[
        {
          path:'courses',
          element:<Courses/>
        },
        {
          path:'mock-test',
          element:<MockTest/>
        },
        {
          path:'reports',
          element:<Reports/>
        }
      ]
    },
     {
      path:"/student/:id",
      element:
      <div>
        <Nav/>
        <Para/>
      </div>
     },
     {
      path:'*',
      element:<NotFound/>
     }
  ]
);
function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <RouterProvider router={router}/>
      {/* <Nav/> */}
    </div>
  )
}

export default App
