import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/Layout";
import PrivateRoutes from "./PrivateRoutes";

// Each page is its own chunk, so the first load only downloads the page being visited
const Home = lazy(() => import("../pages/Home"));
const Products = lazy(() => import("../pages/Products"));
const Product = lazy(() => import("../pages/Product"));
const CartPage = lazy(() => import("../pages/CartPage"));
const NotFound = lazy(() => import("../pages/NotFound"));

const AllRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route
          path="/cart"
          element={
            <PrivateRoutes>
              <CartPage />
            </PrivateRoutes>
          }
        />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<Product />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AllRoutes;
