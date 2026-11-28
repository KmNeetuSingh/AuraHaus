import { Button } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { PiLockKeyLight } from "react-icons/pi";
import EmptyState from "../components/EmptyState";
import { useAuthModal } from "../components/Auth/authModalContext";

// Signed-out visitors see a sign-in prompt instead of being sent back to the home page.
// Once they sign in, the protected page appears in place.
const PrivateRoutes = ({ children }) => {
  const { isLogin } = useSelector((state) => state.loginState);
  const { openLogin, openSignup } = useAuthModal();

  if (isLogin) return children;

  return (
    <EmptyState
      icon={PiLockKeyLight}
      title="Sign in to view your basket"
      description="Your basket is saved to your account, so you can pick up right where you left off."
    >
      <Button variant="primary" onClick={openLogin}>
        Sign In
      </Button>
      <Button variant="secondary" onClick={openSignup}>
        Create Account
      </Button>
    </EmptyState>
  );
};

export default PrivateRoutes;
