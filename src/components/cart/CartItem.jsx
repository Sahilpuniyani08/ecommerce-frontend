import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteFromCart, getCart } from "../../features/cart/cartThunks";
import Loader from "../common/Loader";


const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [removed, setRemoved] = useState(false);

  const handleRemove = async () => {
    try {
      setLoading(true);
     // adjust if API expects something else
      const res = await dispatch(deleteFromCart(item._id)).unwrap();
      if (res) {
        // fade out animation
        setRemoved(true);
        setTimeout(() => {
          dispatch(getCart()); // refresh cart
        }, 300);
      }
    } catch (err) {
      console.error("Failed to remove from cart:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`flex items-center justify-between bg-white rounded-2xl shadow-sm p-4 transform transition-all duration-300 ${
        removed ? "-translate-x-full opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={item.productId.image}
          alt={item.productId.name}
          className="w-20 h-20 object-cover rounded-xl"
        />
        <div>
          <h2 className="font-semibold text-textPrimary">
            {item.productId.name}
          </h2>
          <p className="text-sm text-textPrimary">
            ₹{item.productId.price} × {item.quantity}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <p className="text-lg font-bold text-textPrimary">
          ₹{item.productId.price * item.quantity}
        </p>
        <button
          onClick={handleRemove}
          disabled={loading}
          className="px-3 py-1 text-sm bg-red-500 text-white rounded-xl hover:bg-red-600 flex items-center justify-center"
        >
          {loading ? <Loader width="w-4" height="h-4" /> : "Remove"}
        </button>
      </div>
    </div>
  );
};

export default CartItem;
