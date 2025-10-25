import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProductById, fetchProducts } from "../../services/productService";


// ✅ Get all products with filters
export const getProducts = createAsyncThunk(
  "products/getAll",
  async (params, { rejectWithValue }) => {
    try {
      const res = await fetchProducts(params); // params = { category, search, etc. }
      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch products");
    }
  }
);

// ✅ Get single product (no slice, only thunk)
export const getSingleProduct = createAsyncThunk(
  "products/getOne",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetchProductById(id);
      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch product");
    }
  }
);
