import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../Context/CartContext";

function Navbar() {
  const { cartCount } = useContext(CartContext);

  return (
    <>
      <Link to="/">Home</Link> || 
      <Link to="/products">Products</Link> || 
      <Link to="/login">Login</Link>

      <h2>Cart : {cartCount}</h2>
    </>
  );
}

export default Navbar;