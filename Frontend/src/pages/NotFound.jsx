import { Button } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { PiSmileySadLight } from "react-icons/pi";
import EmptyState from "../components/EmptyState";

const NotFound = () => (
  <EmptyState
    icon={PiSmileySadLight}
    title="We couldn't find that page"
    description="The page you're looking for may have moved or no longer exists."
    minH="55vh"
  >
    <Button as={RouterLink} to="/" variant="primary">
      Back to Home
    </Button>
    <Button as={RouterLink} to="/products" variant="secondary">
      Shop All Products
    </Button>
  </EmptyState>
);

export default NotFound;
