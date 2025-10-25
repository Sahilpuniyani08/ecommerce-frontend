import { createSlice } from "@reduxjs/toolkit";
import { loginUser } from "./authThunks";
import { registerUser } from "./authThunks";
import { removeToken, saveToken } from "../../utils/tokenUtils";

const initialState = {
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            removeToken();
        },
        addUser: (state, action) => {
            state.user = action.payload.user;
        }
    }
});

export const { logout, addUser } = authSlice.actions;
export default authSlice.reducer;
