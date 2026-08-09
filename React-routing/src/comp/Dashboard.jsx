import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Dashbooard = () => {
  const navi = useNavigate();
  function handleclick(){
    navi('/')
  }
  return (
    <div>
      <h2>Dashboard</h2>
      
      <button onClick={handleclick}>
        Move to Home page
      </button>
      <Outlet/>
    </div>
  )
}

export default Dashbooard
