import { Link } from "react-router-dom";
import "../styles/Neon.css";

function StandCard({ name, bikes, distance }) {

  return (

    <div className="stand-card">

      <h2 className="stand-title">{name}</h2>

      <p>Available Bikes: {bikes}</p>
      <p>Distance: {distance}</p>

      <Link to="/bike">
        <button className="neon-btn">
          Unlock Bike
        </button>
      </Link>

    </div>

  );

}

export default StandCard;