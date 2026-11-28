import { Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const Logo = ({ onClick }) => (
  <Link as={RouterLink} to="/" onClick={onClick} _hover={{ textDecoration: "none" }} aria-label="AuraHaus home">
    <Text
      as="span"
      fontFamily="heading"
      fontSize={["2xl", "2xl", "2xl", "3xl"]}
      fontWeight={600}
      letterSpacing="tight"
      lineHeight="1"
      whiteSpace="nowrap"
    >
      Aura
      <Text as="span" color="brand.500">
        Haus
      </Text>
    </Text>
  </Link>
);

export default Logo;
