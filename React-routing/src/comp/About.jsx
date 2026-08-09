import React from 'react'
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navi = useNavigate();
  function handleclick(){
    navi('/dashboard');
  }
  return (
    <div>
      <h2>About page</h2>
      <button onClick={handleclick}>
        Move to Dashboard
      </button>
    </div>
  )
}

export default About
