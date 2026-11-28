import { combineReducers } from "redux";
import { loginReducer } from "./Login/reducer";
import { cartReducer } from "./Cart/reducer";

const rootReducer = combineReducers({
  loginState: loginReducer,
  cartData: cartReducer,
});

export default rootReducer;
