// src/features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { getCart } from "./cartThunks";

const initialState = {
  cart: null,   // <-- whole cart object, not just items
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload; 
      })
      .addCase(getCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch cart";
      });
  },
});

export default cartSlice.reducer;
