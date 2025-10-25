// Base URL (switch this based on environme
export const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Auth-related routes
export const AUTH_ROUTES = {
  LOGIN_USER: '/users/login',
  REGISTER_USER: '/users/register',
};
export const PRODUCTS_ROUTES = {
  GET_PRODUCTS: '/products',
  GET_SINGLE_PRODUCT: '/products',
};

export const CART_ROUTES = {
  GET_CART: '/cart',
  ADD_TO_CART: '/cart',
  DELETE_FROM_CART: '/cart'
};

export const ORDER_ROUTES = {
  GET_ORDERS: '/orders',
  CREATE_ORDER: '/orders',
  VERIFY_PAYMENT: '/orders/verify'
};
export const CONTACT_ROUTES = {
  CONTACT_QUERY: '/contact'
};

// You can define additional route groups similarly
