import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Redux/Cart/action";
import { getErrorMessage } from "../Utils/api";
import { useAuthModal } from "../components/Auth/authModalContext";

// Shared "Add to Basket" behaviour for product cards and the product page
export const useAddToCart = () => {
  const dispatch = useDispatch();
  const toast = useToast();
  const { openLogin } = useAuthModal();
  const { isLogin } = useSelector((state) => state.loginState);
  const [pendingId, setPendingId] = useState(null);

  const add = async (product, quantity = 1) => {
    // The sign-in modal explains itself, so no extra toast here
    if (!isLogin) {
      openLogin();
      return false;
    }

    setPendingId(product._id);
    try {
      await dispatch(addToCart(product._id, quantity));
      toast({
        title: "Added to basket",
        description: quantity > 1 ? `${product.title} × ${quantity}` : product.title,
        status: "success",
      });
      return true;
    } catch (error) {
      toast({
        title: "Couldn't add to basket",
        description: getErrorMessage(error),
        status: "error",
      });
      return false;
    } finally {
      setPendingId(null);
    }
  };

  return { add, pendingId };
};
