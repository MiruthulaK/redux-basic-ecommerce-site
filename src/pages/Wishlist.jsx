import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";

export default function Wishlist() {
  const wishlist = useSelector(state => state.wishlist);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Wishlist</h2>

      {wishlist.length === 0 && <p>No items in wishlist</p>}

      {wishlist.map(item => (
        <div key={item.id}>
          {item.name} - ₹{item.price}

          <button onClick={() => dispatch(removeFromWishlist(item.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}