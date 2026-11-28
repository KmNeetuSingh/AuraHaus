import { createContext, useContext } from "react";

export const AuthModalContext = createContext({
  openLogin: () => {},
  openSignup: () => {},
});

// Any component can open the sign-in / create-account modal
export const useAuthModal = () => useContext(AuthModalContext);
