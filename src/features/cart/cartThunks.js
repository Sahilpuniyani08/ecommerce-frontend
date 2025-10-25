// src/features/cart/cartThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { addToCartService, deletefromCartService, getCartService } from "../../services/cartService";


// Add to cart
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      return await addToCartService({ productId, quantity });
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to add to cart");
    }
  }
);

// Add to cart
export const deleteFromCart = createAsyncThunk(
  "cart/deleteFromCart",
  async (params, { rejectWithValue }) => {
    try {
      return await deletefromCartService(params);
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete product");
    }
  }
);

// Get cart
export const getCart = createAsyncThunk(
  "cart/getCart",
  async (_, { rejectWithValue }) => {
    try {
      return await getCartService();
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch cart");
    }
  }
);
