// Imports the vehicle data and reuseable VehicleCard component
import {useState} from "react";

import VehicleCard from "./components/vehicleCard";
import VehicleForm from "./components/VehicleForm";
import {NavLink} from "react-router-dom";


function App({ vehicles, setVehicles, isOwnerView }) {

  //Remembers the driver's selected vehicle type. "All" starts with every type.
  const [selectedType, setSelectedType] = useState("All");


  // Stores the maximum weekly price separately so it can change without affecting the minimum.
  const [maxWeeklyPrice, setMaxWeeklyPrice] = useState("");
 const [minWeeklyPrice, setMinWeeklyPrice] = useState("");

     // null means no vehicle is being edited.
   const [editVehicleId, setEditVehicleId] = useState(null);
   const [pendingDeleteId, setPendingDeleteId] = useState(null);
   const vehicleToEdit = vehicles.find((vehicle) => vehicle.id === editVehicleId);
  

  // Check whether each car matches the type and price filters. These belong inside .filter() because they’re calculated separately for each car.
  const visibleVehicles = vehicles.filter((vehicle) => {
    const matchesType = selectedType === "All" || vehicle.type === selectedType;
    const matchesPrice = (minWeeklyPrice === "" || vehicle.pricePerWeek >= Number(minWeeklyPrice)) && (maxWeeklyPrice === "" || vehicle.pricePerWeek <= Number(maxWeeklyPrice));

   

    return matchesType && matchesPrice;
  });
     
   function addVehicle(listing) {
    // Adds the new vehicle to the list of vehicles.
    setVehicles((currentVehicles) => {
      const nextId = Math.max(0, ...currentVehicles.map((car) => car.id)) + 1;
      return [...currentVehicles, {...listing, id: nextId}];
    });
  }
    
  function updateVehicle(vehicleId, changes) {
    // Updates the vehicle in the list of vehicles.
    setVehicles((currentVehicles) => 
      currentVehicles.map((vehicle) => 
        vehicle.id === vehicleId ?
         {...vehicle, ...changes, id: vehicleId} 
         : vehicle
      )
    );
  }
    
  function deleteVehicle(vehicleId) {
  setVehicles((currentVehicles) =>
    currentVehicles.filter((vehicle) => vehicle.id !== vehicleId)
  );

  if (editVehicleId === vehicleId) {
    setEditVehicleId(null);
  }
}

  return (
    <main>
      <h1>DriveShare Rentals</h1>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Browse Rentals</NavLink>
        {" | "}
        <NavLink to="/manage">Manage Listings</NavLink>
      </nav>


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

          <div key={vehicle.id}>
            <VehicleCard vehicle={vehicle} />
            {isOwnerView && (
              <button type="button" onClick={() => setEditVehicleId(vehicle.id)}>
                Edit Vehicle
              </button>
            )}

            {isOwnerView && (
      pendingDeleteId === vehicle.id ? (
    <div>
      <p>Delete this listing?</p>
      <button type="button" onClick={() => setPendingDeleteId(null)}>
        Cancel
      </button>
      <button type="button" onClick={() => {
        deleteVehicle(vehicle.id);
        setPendingDeleteId(null);
      }}>
        Confirm Delete
      </button>
    </div>
      ) : (
    <button type="button" onClick={() => setPendingDeleteId(vehicle.id)}>
      Delete Vehicle
    </button>
     )
      )}
          </div>
        

        ))}
        </div>
      </section>
         
      {isOwnerView && editVehicleId && (
        <p>Editing: {vehicleToEdit?.year} {vehicleToEdit?.make} {vehicleToEdit?.model}</p>)}
       {/* Shows the listing form below the Browse Vehicles section. */}
      {isOwnerView && (
        <VehicleForm
        key={vehicleToEdit?.id ?? "new"}
          onAddVehicle={addVehicle}
          onUpdateVehicle={(id, changes) => {
            updateVehicle(id, changes);
            setEditVehicleId(null);
          }}
          vehicleToEdit={vehicleToEdit}  
        />
      )}
    </main>
  );
}

export default App;




