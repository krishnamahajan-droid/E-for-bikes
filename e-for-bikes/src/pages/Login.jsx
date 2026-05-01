import { useNavigate } from "react-router-dom";
import "../styles/Neon.css";
import logo from "../assets/Logo.png";

function Login(){

const navigate = useNavigate()

return(
    

<div className="login-page">
<div className="orb orb1"></div>
<div className="orb orb2"></div>
<div className="login-card">

<img src={logo} className="logo-large"/>
<h1 className="neon-title">E-For Bikes</h1>

<p className="subtitle">
Smart Campus E-Bike System
</p>

<input type="email" placeholder="Student Email"/>

<input type="password" placeholder="Password"/>

<button className="neon-btn" onClick={()=>navigate("/home")}>
Login
</button>

<p className="link-text" onClick={()=>navigate("/signup")}>
Create Account
</p>

</div>

</div>

)

}

export default Login