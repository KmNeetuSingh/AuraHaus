import { getStoredUser } from "../../Utils/api";
import { LOGIN_NOT, LOGIN_SUCCESS, LOGOUT } from "./actionTypes";

// Start from the saved session so a page refresh keeps the user signed in.
// Old sessions saved without a token are treated as signed out.
const stored = getStoredUser();

const initialState = {
  isLogin: Boolean(stored?.token),
  token: stored?.token || "",
  username: stored?.data || "",
  error: false,
};

export const loginReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case LOGIN_SUCCESS:
      return {
        isLogin: true,
        token: payload.token,
        username: payload.username,
        error: false,
      };
    case LOGIN_NOT:
      return { isLogin: false, token: "", username: "", error: true };
    case LOGOUT:
      return { isLogin: false, token: "", username: "", error: false };
    default:
      return state;
  }
};
