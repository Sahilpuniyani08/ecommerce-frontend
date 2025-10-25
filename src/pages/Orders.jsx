import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrders } from "../features/orders/orderThunks";
import Loader from "../components/common/Loader";

// Map statuses to steps
const STATUS_STEPS = ["pending", "confirmed", "shipped", "delivered"];

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.order);

  const [selectedOrder, setSelectedOrder] = useState();
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);

  useEffect(() => {
    dispatch(getOrders());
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

  if (!orders?.length) {
    return (
      <div className="flex items-center justify-center h-screen text-textPrimary font-semibold text-lg">
        No orders found
      </div>
    );
  }

  const handleSelectOrder = (order) => {
    setSelectedOrder(order);
    if (window.innerWidth < 768) {
      setIsMobileModalOpen(true);
    }
  };


  const renderStatusPill = (status) => {
    let color = "bg-gray-200 text-gray-700";
    if (status === "pending") color = "bg-yellow-100 text-yellow-700";
    if (status === "confirmed") color = "bg-blue-100 text-blue-700";
    if (status === "shipped") color = "bg-purple-100 text-purple-700";
    if (status === "delivered") color = "bg-green-100 text-green-700";
    if (status === "cancelled") color = "bg-red-100 text-red-700";

    return (
      <span
        className={`px-2 py-1 text-xs rounded-full font-medium whitespace-nowrap ${color}`}
      >
        {status}
      </span>
    );
  };

  // Function for rendering stepper
  const renderStepper = (status) => {
    if (status === "cancelled") {
      return (
        <div className="flex items-center justify-center text-red-600 font-semibold">
          Cancelled ❌
        </div>
      );
    }

    const currentStep = STATUS_STEPS.indexOf(status);

    return (
      <div className="flex justify-between items-center relative mb-6">
        {STATUS_STEPS.map((step, idx) => {
          const isCompleted = idx <= currentStep;
          return (
            <div key={step} className="flex-1 flex items-center">
              {/* Circle */}
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-xs font-bold ${isCompleted
                  ? "bg-textPrimary text-white"
                  : "bg-gray-200 text-gray-400"
                  }`}
              >
                {idx + 1}
              </div>
              {/* Label */}
              <div className="absolute mt-14 text-xs font-medium text-gray-600">
                {step}
              </div>
              {/* Line */}
              {idx < STATUS_STEPS.length - 1 && (
                <div
                  className={`flex-1 h-[2px] ${isCompleted ? "bg-textPrimary" : "bg-gray-300"
                    }`}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row  items-start gap-6 p-4 md:p-8 bg-accentPrimary">
      {/* Orders List */}
      <div className="w-full md:w-1/3 bg-white rounded-3xl shadow-md p-4 flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-textPrimary mb-2">My Orders</h2>
        {orders.map((order) => (
          <div
            key={order._id}
            onClick={() => handleSelectOrder(order)}
            className={`p-3 border rounded-xl cursor-pointer transition-all hover:shadow-md flex flex-col gap-2 ${selectedOrder?._id === order._id ? "border-textPrimary" : "border-gray-200"
              }`}
          >
            <div className="flex justify-between items-center">
              <div className="text-sm font-semibold text-textPrimary">
                Order #{order._id.slice(-6)}
              </div>
              {renderStatusPill(order.status)}
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {order.products.map((p, idx) => (
                <img
                  key={idx}
                  src={p.productId.image}
                  alt={p.productId.name}
                  className="w-10 h-10 object-cover rounded-md"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Order Details (desktop) */}
      <div className="hidden  md:block md:flex-1 min-h-screen bg-white rounded-3xl shadow-md p-6 ">
        {selectedOrder ? (
          <>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">
              Order Details #{selectedOrder._id.slice(-6)}
            </h2>
            {renderStepper(selectedOrder.status)}

            <p className="text-sm text-gray-600 mb-2">
              Status: {selectedOrder.status}
            </p>
            <p className="text-sm text-gray-600 mb-4">
              Total: ₹{selectedOrder.amount}
            </p>
            <div className="flex flex-col gap-4">
              {selectedOrder.products.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border rounded-xl p-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.productId.image}
                      alt={p.productId.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-semibold text-textPrimary">
                        {p.productId.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        ₹{p.productId.price} × {p.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-textPrimary">
                    ₹{p.productId.price * p.quantity}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex items-center  w-full justify-center h-screen text-gray-400">
            Select an order to view details
          </div>
        )}
      </div>

      {/* Mobile Modal */}
      {isMobileModalOpen && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-11/12 max-h-[80vh] overflow-y-auto">
            <button
              onClick={() => setIsMobileModalOpen(false)}
              className="mb-4 text-red-500 font-semibold"
            >
              Close
            </button>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">
              Order Details #{selectedOrder._id.slice(-6)}
            </h2>
            {renderStepper(selectedOrder.status)}
            <p className="text-sm text-gray-600 mb-2">Status: {selectedOrder.status}</p>
            <p className="text-sm text-gray-600 mb-4">
              Total: ₹{selectedOrder.amount}
            </p>
            <div className="flex flex-col gap-4">
              {selectedOrder.products.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border rounded-xl p-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.productId.image}
                      alt={p.productId.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-semibold text-textPrimary">
                        {p.productId.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        ₹{p.productId.price} × {p.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-textPrimary">
                    ₹{p.productId.price * p.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
