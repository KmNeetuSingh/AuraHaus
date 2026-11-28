import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import card from "../../Utils/Homepage/Section2";
import CategoryTile from "./CategoryTile";

const Section2 = () => {
  return (
    <Box px={[4, 6, 12, 24]} py={10} maxW="1400px" mx="auto">
      <Box mb={5}>
        <Heading size="lg">Need a Little Guidance?</Heading>
        <Text fontSize="sm" color="gray.600" mt={1}>
          Check out what&apos;s popular now.
        </Text>
      </Box>

      <SimpleGrid columns={[3, 3, 4, 8]} spacing={3}>
        {card.map((elem) => (
          <CategoryTile key={elem.title} {...elem} />
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default Section2;
