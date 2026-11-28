import { api, clearUser, getToken } from "../../Utils/api";
import { LOGOUT } from "../Login/actionTypes";
import {
  CARTITEMS,
  CART_FAILURE,
  CART_REMOVE_ITEM,
  CART_REQUEST,
  CART_RESET,
  CART_SET_QUANTITY,
} from "./actionTypes";

// silent: refresh without showing the loading state (e.g. updating the basket badge)
export const getCartItems =
  ({ silent = false } = {}) =>
  async (dispatch) => {
    if (!getToken()) {
      dispatch({ type: CART_RESET });
      return;
    }

    if (!silent) dispatch({ type: CART_REQUEST });

    try {
      const { data } = await api.get("/cart");
      dispatch({ type: CARTITEMS, payload: data.items || [] });
    } catch (error) {
      dispatch({ type: CART_FAILURE });

      // Expired or invalid token: sign the user out instead of leaving a broken session
      if (error.response?.status === 401) {
        clearUser();
        dispatch({ type: LOGOUT });
        dispatch({ type: CART_RESET });
      }
    }
  };

// The thunks below throw on failure so the caller can show a toast
export const addToCart = (productId, quantity = 1) => async (dispatch) => {
  await api.post(`/cart/add/${productId}`, { quantity });
  await dispatch(getCartItems({ silent: true }));
};

export const updateCartQuantity = (productId, quantity) => async (dispatch) => {
  await api.patch(`/cart/update/${productId}`, { quantity });
  dispatch({ type: CART_SET_QUANTITY, payload: { productId, quantity } });
};

export const removeFromCart = (productId) => async (dispatch) => {
  await api.delete(`/cart/remove/${productId}`);
  dispatch({ type: CART_REMOVE_ITEM, payload: productId });
};

export const clearCart = (items) => async (dispatch) => {
  await Promise.all(
    items.map((item) => api.delete(`/cart/remove/${item.productId}`))
  );
  dispatch({ type: CARTITEMS, payload: [] });
};
