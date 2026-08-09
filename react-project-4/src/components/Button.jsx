import React from 'react'

const Button = (props) => {
  return (
    
    <div>
        {props.children}
        <button onClick={props.incr}>
        {props.text}
        <input onChange={(e)=>props.setName(e.target.value)}/>
      </button>
    </div>
  )
}

export default Button
