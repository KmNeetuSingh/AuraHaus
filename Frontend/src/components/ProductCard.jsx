import { Box, Button, Image, LinkBox, LinkOverlay, Skeleton, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { formatPrice } from "../Utils/format";
import { categoryLabel } from "../Utils/categories";

const ProductCard = ({ product, onAdd, isAdding }) => (
  <LinkBox
    as="article"
    data-group
    display="flex"
    flexDirection="column"
    h="100%"
    borderRadius="xl"
    border="1px solid"
    borderColor="gray.100"
    bg="white"
    overflow="hidden"
    transition="box-shadow .2s ease, transform .2s ease"
    _hover={{ boxShadow: "lg", transform: "translateY(-3px)" }}
  >
    <Box bg="gray.50" overflow="hidden" sx={{ aspectRatio: "1 / 1" }}>
      <Image
        src={product.images?.[0]}
        alt={product.title}
        w="100%"
        h="100%"
        objectFit="contain"
        p={4}
        loading="lazy"
        transition="transform .3s ease"
        _groupHover={{ transform: "scale(1.05)" }}
        fallback={<Skeleton w="100%" h="100%" />}
      />
    </Box>

    <Stack spacing={1.5} p={4} flex="1">
      <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wider">
        {categoryLabel(product.category)}
      </Text>
      <LinkOverlay as={RouterLink} to={`/products/${product._id}`}>
        <Text fontWeight={600} fontSize="sm" noOfLines={2} _groupHover={{ color: "brand.600" }}>
          {product.title}
        </Text>
      </LinkOverlay>
      <Text fontSize="sm" color="gray.600" noOfLines={2}>
        {product.description}
      </Text>
      <Text fontWeight={700} fontSize="md" pt={1} mt="auto">
        {formatPrice(product.price)}
      </Text>
    </Stack>

    {onAdd && (
      <Box px={4} pb={4}>
        {/* position + zIndex keep the button clickable above the card-wide link */}
        <Button
          variant="primary"
          size="sm"
          w="100%"
          position="relative"
          zIndex={1}
          isLoading={isAdding}
          onClick={() => onAdd(product)}
        >
          Add to Basket
        </Button>
      </Box>
    )}
  </LinkBox>
);

export const ProductCardSkeleton = () => (
  <Box borderRadius="xl" border="1px solid" borderColor="gray.100" overflow="hidden">
    <Skeleton sx={{ aspectRatio: "1 / 1" }} />
    <Stack p={4} spacing={2}>
      <Skeleton h="10px" w="40%" />
      <Skeleton h="14px" />
      <Skeleton h="14px" w="80%" />
      <Skeleton h="18px" w="30%" mt={2} />
    </Stack>
  </Box>
);

export default ProductCard;
