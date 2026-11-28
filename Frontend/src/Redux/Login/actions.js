import { api, clearUser, getErrorMessage, saveUser } from "../../Utils/api";
import { CART_RESET } from "../Cart/actionTypes";
import { LOGIN_NOT, LOGIN_SUCCESS, LOGOUT } from "./actionTypes";

// Resolves to { success, message } so the form can await the real result
export const loginUser = (credentials) => async (dispatch) => {
  try {
    const { data } = await api.post("/user/login", credentials);
    const username = data.user?.username || "";

    // Save first so anything that reads storage during the re-render sees the new session
    saveUser({ token: data.token, username });
    dispatch({ type: LOGIN_SUCCESS, payload: { token: data.token, username } });

    return { success: true, message: `Welcome back, ${username}!` };
  } catch (error) {
    dispatch({ type: LOGIN_NOT });

    return {
      success: false,
      message: getErrorMessage(error, "Sign in failed. Please try again."),
    };
  }
};

export const logoutUser = () => (dispatch) => {
  clearUser();
  dispatch({ type: LOGOUT });
  dispatch({ type: CART_RESET });
};
