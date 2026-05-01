import Navbar from "../components/Navbar";
import StandCard from "../components/StandCard";
import "../styles/Neon.css";

function Stands(){

return(

<div>

<Navbar/>

<h1 className="neon-title center">
Nearby Bike Stands
</h1>

<div className="grid">

<StandCard
name="Hostel Gate"
bikes="6"
distance="120m"
/>

<StandCard
name="Library Stand"
bikes="4"
distance="200m"
/>

<StandCard
name="College Block A"
bikes="3"
distance="150m"
/>

</div>

</div>

)

}

export default Stands