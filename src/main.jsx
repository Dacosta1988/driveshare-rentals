import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import { Routes, Route } from 'react-router-dom'
import VehicleDetails from './components/VehicleDetails.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

{/* allows the app to changes pages without reloading the page or browser*/}
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<App />} />
  <Route path="/vehicles/:vehicleId" element={<VehicleDetails />} />
</Routes>
    </BrowserRouter>
  </StrictMode>,
)
