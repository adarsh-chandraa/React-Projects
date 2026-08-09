import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navi = useNavigate();
  function handleClick(){
    navi('/about');
  }
  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={handleClick}>
        Move to About page
      </button>
    </div>
  )
}

export default Home
