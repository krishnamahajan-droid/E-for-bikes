import Navbar from "../components/Navbar";
import BikeCard from "../components/BikeCard";
import "../styles/Neon.css";

function BikeStatus(){

return(

<div>

<Navbar/>

<h1 className="neon-title center">
Bike Status
</h1>

<div className="grid">

<BikeCard
id="EB-102"
battery="78"
range="12"
/>

</div>

</div>

)

}

export default BikeStatus