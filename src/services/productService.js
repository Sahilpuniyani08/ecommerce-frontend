import api from "../api/axiosInstance";
import { PRODUCTS_ROUTES } from "../constants/apiRoutes";


export const fetchProducts = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${PRODUCTS_ROUTES.GET_PRODUCTS}?${query}` : PRODUCTS_ROUTES.GET_PRODUCTS;
  const res = await api.get(url);
  return res.data;
};

// ✅ Get single product by ID
export const fetchProductById = async (id) => {
  const res = await api.get(`${PRODUCTS_ROUTES.GET_SINGLE_PRODUCT}/${id}`);
  return res.data;
};
