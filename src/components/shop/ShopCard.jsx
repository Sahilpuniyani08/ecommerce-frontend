import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, getCart } from "../../features/cart/cartThunks";
import Loader from "../common/Loader";

const ShopCard = ({ product, idx }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart } = useSelector((state) => state.cart);
  const [loading, setLoading] = useState(false);

  // ✅ Check if product is in cart
  const isInCart = cart?.products?.some(
    (p) => p.productId._id === product._id
  );

  const handleAddToCart = async (e) => {
    e.preventDefault(); // prevent <Link> navigation when button clicked

    if (isInCart) {
      navigate("/cart");
      return;
    }

    try {
      setLoading(true);
      await dispatch(addToCart({ productId: product._id, quantity: 1 })).unwrap();
      await dispatch(getCart()); // refresh cart
    } catch (err) {
      console.error("Failed to add to cart:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="block">
      <div
        className={`group rounded-3xl overflow-hidden flex flex-col shadow-sm bg-white/5 backdrop-blur-md border border-white/10 
        ${idx % 7 === 6 ? "col-span-2 row-span-2" : ""}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className={`rounded-3xl transform transition-transform duration-500 ease-in-out group-hover:scale-105
          ${idx % 7 === 6
              ? "w-full flex-1 h-[500px] object-cover mb-2"
              : "w-full h-[250px] object-cover mb-2"
          }`}
        />
        <div className="flex flex-col sm:flex-row items-start justify-between p-2 text-textPrimary">
          <div>
            <div className="font-semibold tracking-tight text-sm">{product.name}</div>
            <div className="font-medium tracking-tight text-sm capitalize">{product.category}</div>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <div className="font-semibold tracking-tight text-sm">₹{product.price}</div>
            <button
              onClick={handleAddToCart}
              disabled={loading}
              className={`flex items-center justify-center gap-2 border text-xs px-2 py-1 rounded-xl transition-all ease-in
                ${
                  isInCart
                    ? "bg-white border-textPrimary text-textPrimary"
                    : "bg-textPrimary text-white hover:bg-textPrimary/50"
                }`}
            >
              {loading ? (
                <Loader />
              ) : isInCart ? (
                "Added"
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
