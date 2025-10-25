// src/services/orderService.js
import api from "../api/axiosInstance";
import { ORDER_ROUTES } from "../constants/apiRoutes";

// Create Razorpay order (returns razorpayOrder, amount, cartId)
export const createRazorpayOrderService = async () => {
  const response = await api.post(ORDER_ROUTES.CREATE_ORDER);
  return response.data;
};

// Verify Razorpay payment
export const verifyRazorpayPaymentService = async (paymentData) => {
  const response = await api.post(ORDER_ROUTES.VERIFY_PAYMENT, paymentData);
  return response.data;
};

// Get all orders
export const getOrdersService = async () => {
  const response = await api.get(ORDER_ROUTES.GET_ORDERS);
  return response.data;
};
