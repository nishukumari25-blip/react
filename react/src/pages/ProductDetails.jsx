import { useContext, useRef, useState } from "react";

import useFetch from "../Hooks/useFetch";

import ProductCard from "../Components/ProductCard";

import { CartContext } from "../Context/CartContext";
function ProductDetails() {
  const { id } = useParams();

  const product = useFetch(`https://fakestoreapi.com/products/${id}`);

  return (
    <div>
      <h1>Product Details</h1>

      <img src={product.image} width="200" />

      <h2>{product.title}</h2>

      <p>{product.description}</p>

      <h3>₹ {product.price}</h3>
    </div>
  );
}

export default ProductDetails;