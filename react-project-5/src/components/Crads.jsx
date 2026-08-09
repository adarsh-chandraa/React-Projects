import React from 'react'
import "./Crads.css"
const Crads = (props) => {
  return (
    <div>
     <input type="text" onChange={(e)=>props.setName(e.target.value)}/>
     <p>Name state variable ki value inside card :{props.name}</p>
    </div>
  )
}

export default Crads
