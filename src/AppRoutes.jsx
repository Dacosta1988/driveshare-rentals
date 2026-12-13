import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import initialVehicles from "./data/vehicles";
import App from "./App.jsx";
import VehicleDetails from "./components/VehicleDetails.jsx";
import About from "./components/About.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

export default function AppRoutes() {
  // Keep one shared vehicle list when users switch between pages.
  const [vehicles, setVehicles] = useState(initialVehicles);

  return (
    <>
    <Routes>
      <Route
        path="/"
        element={<App vehicles={vehicles} setVehicles={setVehicles} />}
      />
      <Route
        path="/manage"
        element={<App vehicles={vehicles} setVehicles={setVehicles} isOwnerView />}
      />
      <Route
        path="/vehicles/:vehicleId"
        element={<VehicleDetails vehicles={vehicles} />}
      />
        <Route path="/about" element={<About />} />
    </Routes>
    <SiteFooter />
    </>
  );
}