import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import card from "../../Utils/Homepage/Section3";
import CategoryTile from "./CategoryTile";

const Section3 = () => {
  return (
    <Box px={[4, 6, 12, 24]} py={10} maxW="1400px" mx="auto">
      <SimpleGrid templateColumns={["1fr", "1fr", "1fr", "220px 1fr"]} spacing={5}>
        <Box>
          <Heading size="lg">Featured Categories</Heading>
          <Text fontSize="sm" color="gray.600" mt={1}>
            Shop what&apos;s popular now.
          </Text>
        </Box>

        <SimpleGrid columns={[3, 3, 4, 8]} spacing={3}>
          {card.map((elem) => (
            <CategoryTile key={elem.title} {...elem} />
          ))}
        </SimpleGrid>
      </SimpleGrid>
    </Box>
  );
};

export default Section3;
