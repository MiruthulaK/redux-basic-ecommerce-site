import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

const products = [
  { id: 1, name: "Shoes", price: 100 },
  { id: 2, name: "Bag", price: 200 },
  { id: 3, name: "Watch", price: 300 },
];

export default function Products() {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Products</h2>

      {products.map(product => (
        <div key={product.id} style={{ margin: "10px" }}>
          <p>{product.name} - ₹{product.price}</p>

          <button onClick={() => dispatch(addToCart(product))}>
            Add to Cart
          </button>

          <button onClick={() => dispatch(addToWishlist(product))}>
            Wishlist
          </button>
        </div>
      ))}
    </div>
  );
}