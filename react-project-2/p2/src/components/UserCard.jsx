import React from 'react'
import pic from '../assets/adarsh_kumar_profile.jpg'
import "./UserCard.css";
const UserCard = (props) => {
  return (
   
   <div className = "user-container" style={props.style}>
      <p id='title'>{props.name}</p>
      <img src={props.image} alt="adarsh" id='user-img'/>
      <p id='user-desc'>{props.desc}</p>
      
    </div>
  )

}

export default UserCard
