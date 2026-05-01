import Navbar from "../components/Navbar";
import "../styles/Neon.css";

function Profile(){

return(

<div>

<Navbar/>

<h1 className="neon-title center">
Student Profile
</h1>

<div className="card">

<h2>Krishna Mahajan</h2>

<p>Student ID: BTECH2025</p>
<p>Total Rides: 18</p>
<p>Monthly Bill: ₹420</p>

<button className="neon-btn">
Download Bill
</button>

</div>

</div>

)

}

export default Profile