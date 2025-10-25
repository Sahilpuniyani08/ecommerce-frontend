import api from "../api/axiosInstance";
import { CART_ROUTES } from "../constants/apiRoutes";


export const addToCartService = async ({ productId, quantity }) => {
  const response = await api.post(CART_ROUTES.ADD_TO_CART, { productId, quantity });
  return response.data;
};

export const getCartService = async () => {
  const response = await api.get(CART_ROUTES.GET_CART);
  return response.data;
};

export const deletefromCartService = async (params) => {

  const response = await api.delete(`${CART_ROUTES.GET_CART}/${params}`);
  return response.data;
};
