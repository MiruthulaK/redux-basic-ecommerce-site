import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px" }}>
      <Link to="/">Products</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/wishlist">Wishlist</Link>
    </nav>
  );
}