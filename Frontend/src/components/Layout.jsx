import { Suspense, useEffect } from "react";
import { Box } from "@chakra-ui/react";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageLoader from "./PageLoader";
import { getCartItems } from "../Redux/Cart/action";

// Shared page frame: the navbar and footer stay mounted while only the page content changes
const Layout = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const { isLogin } = useSelector((state) => state.loginState);

  // Each page used to scroll to the top on its own; do it once for every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Load the basket once so the navbar badge shows the right count after a refresh
  useEffect(() => {
    if (isLogin) dispatch(getCartItems({ silent: true }));
  }, [isLogin, dispatch]);

  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Navbar />
      <Box as="main" flex="1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;
