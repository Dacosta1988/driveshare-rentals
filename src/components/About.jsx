import { Link } from "react-router-dom";
import SiteHeader from "./SiteHeader.jsx";

export default function About() {
  return (
    <main>
      <SiteHeader title="About DriveShare Rentals" />
      <p>DriveShare Rentals helps rideshare drivers find vehicles to rent.</p>
      <ul>
        <li>Drivers can compare vehicles by type and weekly price.</li>
        <li>Vehicle owners can add, edit, and remove listings.</li>
      </ul>
      <Link to="/">Back to Browse Rentals</Link>
    </main>
  );
}