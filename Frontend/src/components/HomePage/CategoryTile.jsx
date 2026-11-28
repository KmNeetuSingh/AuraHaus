import { Flex, Img, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { categoryLink } from "../../Utils/format";

// Small clickable tile used by "Need a Little Guidance?" and "Featured Categories".
// It's a real link, so the whole tile works (previously only the text was), as do middle-click and keyboard.
const CategoryTile = ({ title, img, category }) => (
  <Flex
    as={RouterLink}
    to={categoryLink(category)}
    direction="column"
    justify="space-between"
    gap={3}
    p={3}
    minH="96px"
    borderRadius="xl"
    border="1px solid"
    borderColor="gray.100"
    bg="white"
    boxShadow="sm"
    transition="transform .25s ease, box-shadow .25s ease, border-color .25s ease"
    _hover={{ transform: "translateY(-4px)", boxShadow: "md", borderColor: "brand.200" }}
  >
    <Text fontSize="sm" fontWeight={600} lineHeight="short">
      {title}
    </Text>
    <Img src={img} alt="" w="40px" h="40px" objectFit="contain" loading="lazy" />
  </Flex>
);

export default CategoryTile;
