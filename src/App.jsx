// Imports the vehicle data and reuseable VehicleCard component
import {useState} from "react";
import vehicles from "./data/vehicles";
import VehicleCard from "./components/vehicleCard";

function App() {

  //Remembers the driver's selected vehicle type. "All" starts with every type.
  const [selectedType, setSelectedType] = useState("All");


  // Stores the maximum weekly price separately so it can change without affecting the minimum.
  const [maxWeeklyPrice, setMaxWeeklyPrice] = useState("");
 const [minWeeklyPrice, setMinWeeklyPrice] = useState("");


  // Check whether each car matches the type and price filters. These belong inside .filter() because they’re calculated separately for each car.
  const visibleVehicles = vehicles.filter((vehicle) => {
    const matchesType = selectedType === "All" || vehicle.type === selectedType;
    const matchesPrice = (minWeeklyPrice === "" || vehicle.pricePerWeek >= Number(minWeeklyPrice)) && (maxWeeklyPrice === "" || vehicle.pricePerWeek <= Number(maxWeeklyPrice));

   

    return matchesType && matchesPrice;
  });

  return (
    <main>
      <h1>DriveShare Rentals</h1>
      <p>Find a reliable car for rideshare work.</p>

      <section>
        <h2>Available Vehicles</h2>
         
         <div className="vehicle-filters">
        <label>
          Vehicle Type: {""}
          <select value={selectedType} 
          onChange={(event) => setSelectedType(event.target.value)}>
            <option value="All">All Types</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
          </select>
        </label>

        <label>
          Min Weekly Price ($): {""}
          <input
            type="number"
            /* left this as an option as i may include this later, placeholder="Enter minimum weekly price"*/
            min="0"
            value={minWeeklyPrice}
            onChange={(event) => setMinWeeklyPrice(event.target.value)}
          />
        </label>

        <label>
          Max Weekly Price ($): {""}
          <input
            type="number"


            /* left this as an option as i may include this later,placeholder="Enter maximum weekly price"*/
            value={maxWeeklyPrice}
            onChange={(event) => setMaxWeeklyPrice(event.target.value)}
          />
        </label>
        </div>

        {visibleVehicles.length === 0 && (
          <p>No vehicles match your current filters. Try adjusting your price range.</p>
        )}
        <div className="vehicle-grid">

        {/* Turns each vehicle that passed the filters into a VehicleCard. */}
        {visibleVehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
        </div>
      </section>
    </main>
  );
}

export default App;



