
import vehicles from "../data/vehicles";
import { Link, useParams } from "react-router-dom";

export default function VehicleDetails() {
  const { vehicleId } = useParams();
  const vehicle = vehicles.find((v) => v.id === Number(vehicleId));

    if (!vehicle) {
      return <main><h2>Vehicle not found</h2></main>;
    }

    return (
        <main>

            {/* Returns to the vehicle list without reloading the page. */}
            <Link to="/">Back to Vehicle List</Link>
            <h1>{vehicle.year} {vehicle.make} {vehicle.model}</h1>
            <p>Vehicle Type: {vehicle.type}</p>
            <p>${vehicle.pricePerWeek} per week</p>

            <section>
                {/* Shows every photo for the selected vehicle, not just the cover photo. */}
                <h2>Vehicle Photos</h2>
                {vehicle.images.map((image, index) => (
                    <img 
                    key={image} 
                    src={image} 
                    alt={`${vehicle.make} ${vehicle.model}, photo ${index + 1}`}
                    width="240" 
                    />
                ))}
            </section>
        </main>
    );
}