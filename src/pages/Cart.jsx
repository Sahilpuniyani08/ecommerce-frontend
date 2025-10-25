import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../features/cart/cartThunks";
import CartItem from "../components/cart/CartItem";
import { emptyCart } from "../assets/images";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";

import Loader from "../components/common/Loader";
import { successAnimation } from "../assets/animations";
import { createRazorpayOrderService, verifyRazorpayPaymentService } from "../services/orderService";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart, loading, error } = useSelector((state) => state.cart);

  const [orderStatus, setOrderStatus] = useState("idle"); // idle | placing | success | error
  const [orderError, setOrderError] = useState(null);

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader width="w-10" height="h-10" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500 text-lg">
        {error}
      </div>
    );
  }

  if (!cart?.products?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-textPrimary font-semibold text-lg">
        <img src={emptyCart} alt="empty-cart" className="w-[40vw]" />
        <p className="text-textPrimary font-semibold text-lg md:text:2xl">
          Your cart is empty
        </p>
      </div>
    );
  }

  const total = cart.products.reduce(
    (acc, item) => acc + item.productId.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    setOrderStatus("placing");
    setOrderError(null);

    try {
      // 1️⃣ Create Razorpay order from backend
      const { razorpayOrderId, amount, cartId, currency } = await createRazorpayOrderService();

      // 2️⃣ Razorpay checkout options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount,
        currency: currency,
        name: "Furniqlo",
        description: "Order Payment",
        order_id: razorpayOrderId,
        handler: async (response) => {
          try {
            // 3️⃣ Verify payment on backend
            const result = await verifyRazorpayPaymentService({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              cartId,
            });

            if (result.success) {
              setOrderStatus("success");
              dispatch(getCart());
              setTimeout(() => navigate("/"), 2500);
            } else {
              setOrderStatus("error");
              setOrderError(result.message || "Payment failed");
            }
          } catch (err) {
            setOrderStatus("error");
            setOrderError(err.message || "Payment verification failed");
          }
        },
        modal: {
          ondismiss: () => {
            setOrderStatus("idle"); // user closed checkout
          },
        },
        theme: { color: "#CEDEEB" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setOrderStatus("error");
      setOrderError(err.message || "Failed to initiate payment");
    }
  };

  return (
    <div className="min-h-screen px-4 py-6 md:px-12 md:py-10 bg-accentPrimary border-2 border-white rounded-3xl mx-2 md:mx-10 mt-5">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Cart Items */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {cart.products.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-3xl p-6 shadow-md flex flex-col justify-between">
          <h2 className="text-xl font-semibold text-textPrimary mb-4">
            Order Summary
          </h2>
          <div className="flex flex-col gap-2 mb-6">
            {cart.products.map((item) => (
              <div
                key={item.productId._id}
                className="flex justify-between text-sm text-gray-600"
              >
                <span>{item.productId.name}</span>
                <span>₹{item.productId.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-lg font-bold text-textPrimary border-t pt-4">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          {/* Checkout Button & Animation */}
          <div className="mt-6 w-full flex flex-col items-center relative">
            {(orderStatus === "placing" || orderStatus === "success") && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                {orderStatus === "placing" && (
                  <Loader height="h-14" width="w-14" color="white" />
                )}
                {orderStatus === "success" && (
                  <div className="bg-transparent flex items-center justify-center">
                    <Lottie
                      animationData={successAnimation}
                      loop={false}
                      className="w-48 h-48"
                    />
                  </div>
                )}
              </div>
            )}

            <button
              disabled={orderStatus === "placing" || orderStatus === "success"}
              onClick={handleCheckout}
              className={`w-full py-3 rounded-2xl font-semibold text-white bg-textPrimary hover:bg-textPrimary/90 transition-all
      ${orderStatus !== "idle" ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              Checkout
            </button>

            {orderStatus === "error" && orderError && (
              <p className="text-red-500 text-sm mt-2 text-center">{orderError}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
