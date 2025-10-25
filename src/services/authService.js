import api from "../api/axiosInstance"
import { AUTH_ROUTES } from "../constants/apiRoutes";

export const login = async (data) => {
    console.log("in login service" , data )
    const res = await api.post(AUTH_ROUTES.LOGIN_USER, data);
    console.log(res)
    return res.data; 
};

export const register = async (data) => {
    console.log("in register service: ", data)
    const res = await api.post(AUTH_ROUTES.REGISTER_USER, data);
    return res.data;
};
