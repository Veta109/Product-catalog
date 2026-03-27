import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home";
import ProductPage from "../pages/Product/ProductPage";
import Products from "../components/Products/Products";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/product/:id",
    element: <ProductPage />,
  },
  {
    path: "/product",
    element: <Products />,
  },
]);