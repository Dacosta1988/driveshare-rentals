import { NavLink } from "react-router-dom";

export default function SiteHeader({ title }) {
  return (
    <header>
      <h1>{title}</h1>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Browse Rentals</NavLink>
        {" | "}
        <NavLink to="/manage">Manage Listings</NavLink>
        {" | "}
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}