import React from 'react'
import { useParams } from 'react-router-dom'
const Para = () => {
    const {id} = useParams();
  return (
    <div>
     <h2>Pramas:{id}</h2> 
    </div>
  )
}

export default Para
