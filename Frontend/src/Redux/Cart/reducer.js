import {
  CARTITEMS,
  CART_FAILURE,
  CART_REMOVE_ITEM,
  CART_REQUEST,
  CART_RESET,
  CART_SET_QUANTITY,
} from "./actionTypes";

// items: [{ _id, productId, quantity }] as returned by GET /cart
const initialState = { items: [], loading: false, error: false };

export const cartReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case CART_REQUEST:
      return { ...state, loading: true, error: false };
    case CARTITEMS:
      return { items: payload, loading: false, error: false };
    case CART_FAILURE:
      return { ...state, loading: false, error: true };
    case CART_SET_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === payload.productId
            ? { ...item, quantity: payload.quantity }
            : item
        ),
      };
    case CART_REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((item) => item.productId !== payload),
      };
    case CART_RESET:
      return initialState;
    default:
      return state;
  }
};
