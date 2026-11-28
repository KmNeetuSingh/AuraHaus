import { useEffect, useState } from "react";
import {
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Button,
  Divider,
  Flex,
  Heading,
  HStack,
  Icon,
  Image,
  SimpleGrid,
  Skeleton,
  Stack,
  Tag,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
  PiArrowCounterClockwiseLight,
  PiShieldCheckLight,
  PiSmileySadLight,
  PiTruckLight,
  PiWarningCircleLight,
} from "react-icons/pi";
import { api } from "../Utils/api";
import { categoryLink, formatPrice } from "../Utils/format";
import { categoryLabel } from "../Utils/categories";
import QuantityStepper from "../components/QuantityStepper";
import ProductCard from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import { useAddToCart } from "../hooks/useAddToCart";

const perks = [
  { icon: PiTruckLight, text: "Free standard shipping for members" },
  { icon: PiArrowCounterClockwiseLight, text: "Free returns within 30 days" },
  { icon: PiShieldCheckLight, text: "100% authentic products" },
];

const ProductSkeleton = () => (
  <SimpleGrid columns={[1, 1, 2]} spacing={[6, 8, 14]}>
    <Skeleton borderRadius="2xl" sx={{ aspectRatio: "1 / 1" }} />
    <Stack spacing={4}>
      <Skeleton h="12px" w="25%" />
      <Skeleton h="36px" w="85%" />
      <Skeleton h="28px" w="20%" />
      <Skeleton h="80px" />
      <Skeleton h="48px" borderRadius="full" />
    </Stack>
  </SimpleGrid>
);

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | success | notfound | error
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [related, setRelated] = useState([]);
  const [retryKey, setRetryKey] = useState(0);
  const { add, pendingId } = useAddToCart();

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    setSelectedImage(0);
    setQuantity(1);
    setRelated([]);

    api
      .get(`/product/${id}`)
      .then(({ data }) => {
        if (cancelled) return;
        if (!data.Product) return setStatus("notfound");
        setProduct(data.Product);
        setStatus("success");
      })
      .catch((error) => {
        if (!cancelled) setStatus(error.response?.status === 404 ? "notfound" : "error");
      });

    return () => {
      cancelled = true;
    };
  }, [id, retryKey]);

  // "You may also like": other products from the same category
  useEffect(() => {
    if (status !== "success" || !product?.category) return;
    let cancelled = false;

    api
      .get("/product", { params: { category: product.category } })
      .then(({ data }) => {
        if (cancelled) return;
        setRelated((data.data || []).filter((p) => p._id !== product._id).slice(0, 4));
      })
      .catch(() => !cancelled && setRelated([]));

    return () => {
      cancelled = true;
    };
  }, [status, product]);

  if (status === "notfound") {
    return (
      <EmptyState
        icon={PiSmileySadLight}
        title="Product not found"
        description="This product may have been removed or the link is incorrect."
      >
        <Button as={RouterLink} to="/products" variant="primary">
          Browse Products
        </Button>
      </EmptyState>
    );
  }

  if (status === "error") {
    return (
      <EmptyState
        icon={PiWarningCircleLight}
        title="We couldn't load this product"
        description="Please check your connection and try again."
      >
        <Button variant="primary" onClick={() => setRetryKey((k) => k + 1)}>
          Try Again
        </Button>
      </EmptyState>
    );
  }

  const images = product?.images?.length ? product.images : [];

  return (
    <Box maxW="1200px" mx="auto" px={[4, 6, 10]} py={[6, 8, 10]}>
      {status === "loading" ? (
        <ProductSkeleton />
      ) : (
        <>
          <Breadcrumb fontSize="sm" color="gray.500" mb={6}>
            <BreadcrumbItem>
              <BreadcrumbLink as={RouterLink} to="/">
                Home
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem>
              <BreadcrumbLink as={RouterLink} to={categoryLink(product.category)}>
                {categoryLabel(product.category)}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbItem isCurrentPage>
              <BreadcrumbLink noOfLines={1} maxW={["160px", "320px"]}>
                {product.title}
              </BreadcrumbLink>
            </BreadcrumbItem>
          </Breadcrumb>

          <SimpleGrid columns={[1, 1, 2]} spacing={[6, 8, 14]} alignItems="start">
            {/* Gallery */}
            <Stack spacing={4}>
              <Box
                bg="gray.50"
                borderRadius="2xl"
                overflow="hidden"
                sx={{ aspectRatio: "1 / 1" }}
              >
                <Image
                  src={images[selectedImage]}
                  alt={product.title}
                  w="100%"
                  h="100%"
                  objectFit="contain"
                  p={[4, 8]}
                />
              </Box>

              {images.length > 1 && (
                <HStack spacing={3} overflowX="auto" pb={1}>
                  {images.map((src, index) => (
                    <Box
                      key={src + index}
                      as="button"
                      type="button"
                      aria-label={`Show image ${index + 1}`}
                      flexShrink={0}
                      w={["64px", "80px"]}
                      h={["64px", "80px"]}
                      bg="gray.50"
                      borderRadius="lg"
                      overflow="hidden"
                      border="2px solid"
                      borderColor={selectedImage === index ? "brand.500" : "transparent"}
                      transition="border-color .2s"
                      _hover={{ borderColor: selectedImage === index ? "brand.500" : "gray.300" }}
                      onClick={() => setSelectedImage(index)}
                    >
                      <Image src={src} alt="" w="100%" h="100%" objectFit="contain" p={1} />
                    </Box>
                  ))}
                </HStack>
              )}
            </Stack>

            {/* Details */}
            <Stack spacing={5} position={["static", "static", "sticky"]} top={6}>
              <Box>
                <Text
                  as={RouterLink}
                  to={categoryLink(product.category)}
                  fontSize="xs"
                  fontWeight={700}
                  textTransform="uppercase"
                  letterSpacing="wider"
                  color="brand.600"
                  _hover={{ textDecoration: "underline" }}
                >
                  {categoryLabel(product.category)}
                </Text>
                <Heading size="xl" mt={2} lineHeight="1.2">
                  {product.title}
                </Heading>
              </Box>

              <Text fontSize="2xl" fontWeight={700}>
                {formatPrice(product.price)}
              </Text>

              <Text color="gray.700" lineHeight="tall">
                {product.description}
              </Text>

              {product.tags?.length > 0 && (
                <Wrap spacing={2}>
                  {product.tags.map((tag) => (
                    <WrapItem key={tag}>
                      <Tag size="sm" borderRadius="full" colorScheme="brand" variant="subtle">
                        {tag}
                      </Tag>
                    </WrapItem>
                  ))}
                </Wrap>
              )}

              <Divider />

              <Flex gap={3} align="center" wrap="wrap">
                <QuantityStepper value={quantity} onChange={setQuantity} size="md" />
                <Button
                  variant="primary"
                  size="lg"
                  flex="1"
                  minW="200px"
                  isLoading={pendingId === product._id}
                  loadingText="Adding"
                  onClick={async () => {
                    if (await add(product, quantity)) setQuantity(1);
                  }}
                >
                  Add to Basket · {formatPrice(product.price * quantity)}
                </Button>
              </Flex>

              <Stack spacing={3} bg="gray.50" borderRadius="xl" p={5}>
                {perks.map((perk) => (
                  <Flex key={perk.text} align="center" gap={3} fontSize="sm">
                    <Icon as={perk.icon} boxSize={5} color="brand.600" />
                    <Text>{perk.text}</Text>
                  </Flex>
                ))}
              </Stack>
            </Stack>
          </SimpleGrid>

          {related.length > 0 && (
            <Box mt={[12, 16]}>
              <Heading size="lg" mb={6}>
                You may also like
              </Heading>
              <SimpleGrid columns={[2, 2, 4]} spacing={[3, 4, 6]}>
                {related.map((item) => (
                  <ProductCard
                    key={item._id}
                    product={item}
                    onAdd={add}
                    isAdding={pendingId === item._id}
                  />
                ))}
              </SimpleGrid>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default Product;
