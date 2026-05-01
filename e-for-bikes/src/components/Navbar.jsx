import { Link } from "react-router-dom";
import "../styles/Neon.css";
import logo from "../assets/Logo.png";

function Navbar() {
  return (
    <div className="navbar">

      <div className="nav-left">
        <img src={logo} alt="logo" className="logo" />
        <h2 className="neon-title">E-For Bikes</h2>
      </div>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/stands">Bike Stands</Link>
        <Link to="/profile">Profile</Link>
      </div>

    </div>
  );
}

export default Navbar;