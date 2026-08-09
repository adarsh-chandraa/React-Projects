
import UserCard from "./components/UserCard"
import "./App.css";
import adarsh from "./assets/adarsh_kumar_profile.jpg"
import lotus from "./assets/lotus.jpg"
import sflower from "./assets/sunflower.jpeg"

function App(){
  return (
    <div className="container">
    <UserCard name="Adarsh" desc = "desc1" image={adarsh} style = {{"border-radius":"20px"}}/>
    <UserCard name="Lotus" desc = "desc2" image={lotus}/>
    <UserCard name="Sunflower" desc = "desc3" image = {sflower}/>
     
    </div>
  )
}

export default App
