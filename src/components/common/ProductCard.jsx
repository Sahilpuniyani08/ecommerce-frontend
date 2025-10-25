import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, getCart } from "../../features/cart/cartThunks";
import Loader from "./Loader";

const ProductCard = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart } = useSelector((state) => state.cart);
  const [loading, setLoading] = useState(false);

  // Check if product is already in cart
  const isInCart = cart?.products?.some(
    (p) => p.productId._id === item._id
  );

  const handleAddToCart = async (e) => {
    e.preventDefault();

    if (isInCart) {
      navigate("/cart");
      return;
    }

    try {
      setLoading(true);
      await dispatch(addToCart({ productId: item._id, quantity: 1 })).unwrap();
      await dispatch(getCart());
    } catch (err) {
      console.error("Failed to add to cart:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link to={`/product/${item._id}`}>
      <div
        key={item._id}
        className="group rounded-3xl w-[180px] my-4 md:w-[250px] shadow-sm overflow-hidden flex flex-col shrink-0 cursor-pointer transition-all duration-300 ease-out hover:shadow-md"
      >
        <img
          src={item.image}
          alt={item.name}
          className="rounded-3xl w-full h-[200px] md:h-[260px] object-cover mb-2 transform transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
        <div className="flex flex-col sm:flex-row items-start justify-between p-2 text-textPrimary">
          <div>
            <div className="font-semibold tracking-tight text-sm">
              {item.name}
            </div>
            <div className="font-medium tracking-tight text-sm">
              {item.category}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="font-semibold tracking-tight text-sm">
              ₹{item.price}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={loading}
              className={`flex items-center justify-center gap-2 border text-sm px-2 py-1 rounded-xl transition-all ease-in
                ${isInCart
                  ? "bg-white border-textPrimary text-textPrimary "
                  : "bg-textPrimary text-white hover:bg-textPrimary/50 "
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

export default ProductCard;
