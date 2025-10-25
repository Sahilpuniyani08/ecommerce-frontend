import { createAsyncThunk } from "@reduxjs/toolkit";
import { login, register } from "../../services/authService";
import { saveToken } from "../../utils/tokenUtils";
import { addUser } from "./authSlice";

// ✅ Login thunk
export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      console.log(" login data in thunk", data);
      const res = await login(data);
      console.log(res.token)
      if (res.success) {
        saveToken(res.token);
        dispatch(addUser({ user: res.user })); // ✅ now dispatch works
      }
      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue, dispatch }) => { // ✅ destructure dispatch from thunkAPI
    try {
      console.log("data in thunk", data);
      const res = await register(data);
      console.log(res.token)
      if (res.success) {
        saveToken(res.token);
        dispatch(addUser({ user: res.user })); // ✅ now dispatch works
      }

      return res;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Register failed");
    }
  }
);

