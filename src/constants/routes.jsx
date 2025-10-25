import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import ErrorBoundary from "../pages/ErrorBoundary";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import Orders from "../pages/Orders";
import { MainLayout } from "../pages/MainLayout";
import Shop from "../pages/Shop";
import SingleProduct from "../pages/SingleProduct";


const router = createBrowserRouter([

  // Login & Register don't use MainLayout
  {
    path: "/login",
    index:true,
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  { path: "/orders", element: <Orders /> },
  {
    element: <MainLayout />,  
    errorElement: <ErrorBoundary />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: <Shop /> },
      { path: "/product/:id", element: <SingleProduct /> },
      { path: "/cart", element: <Cart /> },
     
    ],
  },
]);

const AppRoutes = () => <RouterProvider router={router} />;

export default AppRoutes;
