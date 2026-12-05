import { Link } from "react-router-dom";

// This displays the information for one vehicle, React uses this component for every vehicle of this code in App.jsx

function VehicleCard({ vehicle }) {
  return (
    <article className="vehicle-card">

        {/* Displays the first image of the vehicle, which is the main image of the vehicle. */}
        <img src={vehicle.images[0]} 
        alt={`${vehicle.make} ${vehicle.model}`} />


        <h3>{vehicle.year} {vehicle.make} {vehicle.model}</h3>
        <p>Vehicle type: {vehicle.type}</p>
        <p>${vehicle.pricePerWeek} Per Week</p>

        {/* Opens the details page for the vehicle shown on this card. */}
         <Link to={`/vehicles/${vehicle.id}`}>View Details</Link>
    </article>
  );
}

//Makes this component available to other files in the application.
export default VehicleCard;
