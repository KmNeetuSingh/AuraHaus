import { Box, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

// Promo strip above the navbar
const Header = () => {
  return (
    <Box
      as={RouterLink}
      to="/products"
      display="block"
      bgGradient="linear(to-r, brand.800, brand.600, brand.800)"
      color="white"
      textAlign="center"
      px={4}
      py={[2, 2.5]}
      fontSize={["xs", "sm"]}
      _hover={{ textDecoration: "none", opacity: 0.95 }}
    >
      <Text>
        <Text as="span" fontWeight={700}>
          Free standard shipping for members
        </Text>
        <Text as="span" opacity={0.85}>
          {" "}
          · New arrivals every week. Shop now ›
        </Text>
      </Text>
    </Box>
  );
};

export default Header;
