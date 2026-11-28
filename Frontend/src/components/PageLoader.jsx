import { Flex, Spinner } from "@chakra-ui/react";

const PageLoader = ({ minH = "50vh" }) => (
  <Flex minH={minH} align="center" justify="center">
    <Spinner size="xl" thickness="3px" color="brand.500" emptyColor="gray.100" />
  </Flex>
);

export default PageLoader;
