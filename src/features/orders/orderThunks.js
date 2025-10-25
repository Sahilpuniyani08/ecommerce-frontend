// src/features/order/orderThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { getOrdersService } from "../../services/orderService";


export const getOrders = createAsyncThunk(
  "order/getOrders",
  async (_, { rejectWithValue }) => {
    try {
      return await getOrdersService();
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch orders");
    }
  }
);
