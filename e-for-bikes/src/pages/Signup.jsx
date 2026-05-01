import { useNavigate } from "react-router-dom";
import "../styles/Neon.css";

function Signup(){

const navigate = useNavigate()

return(

<div className="login-container">

<h1 className="neon-title">Create Account</h1>

<div className="card">

<input type="text" placeholder="Student Name"/>
<input type="email" placeholder="College Email"/>
<input type="text" placeholder="Student ID"/>
<input type="password" placeholder="Password"/>

<button className="neon-btn" onClick={()=>navigate("/")}>
Register
</button>

</div>

</div>

)

}

export default Signup