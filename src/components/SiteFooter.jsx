import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer>
      <p>DriveShare Rentals · <Link to="/about">About</Link></p>
    </footer>
  );
}