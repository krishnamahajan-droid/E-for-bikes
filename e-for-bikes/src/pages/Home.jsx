import Navbar from "../components/Navbar"
import "../styles/Neon.css"
import { useNavigate } from "react-router-dom"

function Home(){

const navigate = useNavigate()

return(

<div>

<Navbar/>

<div className="dashboard">

<h1 className="neon-title">
Campus Bike Dashboard
</h1>

<div className="dashboard-grid">

<div className="dashboard-card">
<h2>🚲 Available Bikes</h2>
<p>18</p>
</div>

<div className="dashboard-card">
<h2>📍 Bike Stands</h2>
<p>6 Locations</p>
</div>

<div className="dashboard-card">
<h2>⚡ Battery Average</h2>
<p>82%</p>
</div>

</div>

<button
className="neon-btn"
onClick={()=>navigate("/stands")}
>
Find Nearby Bikes
</button>

</div>

</div>

)

}

export default Home