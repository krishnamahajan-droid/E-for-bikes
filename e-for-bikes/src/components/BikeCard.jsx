import "../styles/Neon.css";
import bike from "../assets/Bike.png";

function BikeCard({ id, battery, range }) {

  return (

    <div className="bike-card">

      <img src={bike} alt="bike" className="bike-img"/>
      <img src={bike} className="bike-img" />
      <h2 className="bike-title">Bike ID: {id}</h2>

      <p>Battery: {battery}%</p>
      <p>Range: {range} km</p>

      <button className="neon-btn">
        Start Ride
      </button>

    </div>

  );

}

export default BikeCard;