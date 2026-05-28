import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <div>
      <img src={product.image} width="100" />

      <h3>{product.title}</h3>

      <Link to={`/product/${product.id}`}>
        <button>View Details</button>
      </Link>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;