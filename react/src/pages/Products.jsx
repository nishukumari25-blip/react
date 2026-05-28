import { useContext, useRef, useState } from "react";
import useFetch from "../Hooks/useFetch";
import ProductCard from "../Components/ProductCard";
import { CartContext } from "../Context/CartContext";

function Products() {
  const products = useFetch("https://fakestoreapi.com/products");

  const [filteredProducts, setFilteredProducts] = useState([]);

  const { cartCount, setCartCount } = useContext(CartContext);

  const timerRef = useRef();

  const handleSearch = (e) => {
    clearTimeout(timerRef.current);

    const value = e.target.value;

    timerRef.current = setTimeout(() => {
      const filtered = products.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      );

      setFilteredProducts(filtered);
    }, 500);
  };

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div>
      <h1>Products Page</h1>

      <input type="text" placeholder="Search" onChange={handleSearch} />

      <div>
        {(filteredProducts.length ? filteredProducts : products).map(
          (product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          )
        )}
      </div>
    </div>
  );
}

export default Products;