import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { useAuthModal } from "../Auth/authModalContext";

// Slim account strip for phones and tablets (the desktop navbar has its own account menu)
const Navbar3 = () => {
  const { isLogin, username } = useSelector((state) => state.loginState);
  const { openLogin } = useAuthModal();

  if (isLogin) {
    return (
      <Box display={["block", "block", "block", "none"]} bg="gray.50" px={4} py={2}>
        <Text fontSize="sm">
          Hi, <b>{username || "there"}</b> ✌🏽 Enjoy free standard shipping today.
        </Text>
      </Box>
    );
  }

  return (
    <Flex
      display={["flex", "flex", "flex", "none"]}
      justify="space-between"
      align="center"
      gap={3}
      bg="gray.50"
      px={4}
      py={2}
    >
      <Box lineHeight="short">
        <Text fontSize="sm" fontWeight={700}>
          Sign in for FREE shipping 🚚
        </Text>
        <Text fontSize="xs" color="gray.600">
          New here? You can create an account in seconds.
        </Text>
      </Box>
      <Button size="sm" variant="primary" flexShrink={0} onClick={openLogin}>
        Sign In
      </Button>
    </Flex>
  );
};

export default Navbar3;
