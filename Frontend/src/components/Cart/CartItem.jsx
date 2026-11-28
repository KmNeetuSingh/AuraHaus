import {
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Link,
  Skeleton,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { PiTrashLight, PiTruckLight } from "react-icons/pi";
import { formatPrice } from "../../Utils/format";
import { categoryLabel } from "../../Utils/categories";
import QuantityStepper from "../QuantityStepper";

const rowProps = {
  gap: [3, 5],
  py: 5,
  borderBottom: "1px solid",
  borderColor: "gray.100",
};

const RemoveButton = ({ onRemove, isDisabled }) => (
  <Button
    variant="link"
    size="sm"
    color="gray.600"
    leftIcon={<PiTrashLight />}
    onClick={onRemove}
    isDisabled={isDisabled}
    _hover={{ color: "red.600" }}
  >
    Remove
  </Button>
);

// product: undefined while loading, null if it no longer exists
const CartItem = ({ item, product, isBusy, onQuantityChange, onRemove }) => {
  if (product === undefined) {
    return (
      <Flex {...rowProps}>
        <Skeleton w={["88px", "112px"]} h={["88px", "112px"]} borderRadius="lg" />
        <Stack flex="1" spacing={3}>
          <Skeleton h="12px" w="30%" />
          <Skeleton h="16px" w="70%" />
          <Skeleton h="28px" w="120px" borderRadius="full" />
        </Stack>
      </Flex>
    );
  }

  if (product === null) {
    return (
      <Flex {...rowProps} justify="space-between" align="center">
        <Text color="gray.600">This product is no longer available.</Text>
        <RemoveButton onRemove={onRemove} isDisabled={isBusy} />
      </Flex>
    );
  }

  const link = `/products/${product._id}`;

  return (
    <Flex {...rowProps} opacity={isBusy ? 0.6 : 1} transition="opacity .2s">
      <Box
        as={RouterLink}
        to={link}
        flexShrink={0}
        w={["88px", "112px"]}
        h={["88px", "112px"]}
        bg="gray.50"
        borderRadius="lg"
        overflow="hidden"
      >
        <Image
          src={product.images?.[0]}
          alt={product.title}
          w="100%"
          h="100%"
          objectFit="contain"
          p={2}
        />
      </Box>

      <Stack flex="1" minW={0} spacing={2}>
        <Flex justify="space-between" gap={3} align="start">
          <Box minW={0}>
            <Text fontSize="xs" color="gray.500" textTransform="uppercase" letterSpacing="wider">
              {categoryLabel(product.category)}
            </Text>
            <Link
              as={RouterLink}
              to={link}
              fontWeight={600}
              noOfLines={2}
              _hover={{ color: "brand.600" }}
            >
              {product.title}
            </Link>
            <Text fontSize="sm" color="gray.600" mt={0.5}>
              {formatPrice(product.price)} each
            </Text>
          </Box>
          <Text fontWeight={700} whiteSpace="nowrap">
            {formatPrice(Number(product.price) * item.quantity)}
          </Text>
        </Flex>

        <Flex justify="space-between" align="center" gap={3} wrap="wrap">
          <QuantityStepper
            value={item.quantity}
            onChange={onQuantityChange}
            max={Math.max(10, item.quantity)}
            isDisabled={isBusy}
          />
          <RemoveButton onRemove={onRemove} isDisabled={isBusy} />
        </Flex>

        <Flex align="center" gap={1.5} fontSize="xs" color="green.700">
          <Icon as={PiTruckLight} boxSize={4} />
          <Text>Free standard shipping · Arrives in 5–6 business days</Text>
        </Flex>
      </Stack>
    </Flex>
  );
};

export default CartItem;
