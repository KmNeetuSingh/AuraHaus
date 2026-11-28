import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Button,
  Flex,
  Heading,
  Select,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { PiMagnifyingGlassLight, PiWarningCircleLight } from "react-icons/pi";
import { api } from "../Utils/api";
import { categoryLabel } from "../Utils/categories";
import ProductCard, { ProductCardSkeleton } from "../components/ProductCard";
import EmptyState from "../components/EmptyState";
import { useAddToCart } from "../hooks/useAddToCart";

const SORTERS = {
  featured: null,
  "price-asc": (a, b) => Number(a.price) - Number(b.price),
  "price-desc": (a, b) => Number(b.price) - Number(a.price),
  "name-asc": (a, b) => a.title.localeCompare(b.title),
};

const Products = () => {
  // Read filters from the URL with the router, so links, back/forward and refresh all work
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";
  const sort = SORTERS[searchParams.get("sort")] !== undefined ? searchParams.get("sort") : "featured";

  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [categories, setCategories] = useState([]);
  const [retryKey, setRetryKey] = useState(0);
  const { add, pendingId } = useAddToCart();

  useEffect(() => {
    api
      .get("/product/categories")
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    // Only send filters that are set. The old code sent "category=null", which matched nothing.
    const params = {};
    if (category) params.category = category;
    if (search) params.search = search;

    api
      .get("/product", { params })
      .then(({ data }) => {
        if (cancelled) return;
        setProducts(data.data || []);
        setStatus("success");
      })
      .catch(() => !cancelled && setStatus("error"));

    return () => {
      cancelled = true;
    };
  }, [category, search, retryKey]);

  const sortedProducts = useMemo(() => {
    const compare = SORTERS[sort];
    return compare ? [...products].sort(compare) : products;
  }, [products, sort]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const selectCategory = (value) => {
    const next = new URLSearchParams();
    if (value) next.set("category", value);
    if (sort !== "featured") next.set("sort", sort);
    setSearchParams(next);
  };

  const title = search ? `Results for “${search}”` : categoryLabel(category) || "All Products";

  return (
    <Box maxW="1400px" mx="auto" px={[4, 6, 10]} py={[6, 8]}>
      <Breadcrumb fontSize="sm" color="gray.500" mb={3}>
        <BreadcrumbItem>
          <BreadcrumbLink as={RouterLink} to="/">
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage={!category && !search}>
          <BreadcrumbLink as={RouterLink} to="/products">
            Shop
          </BreadcrumbLink>
        </BreadcrumbItem>
        {(category || search) && (
          <BreadcrumbItem isCurrentPage>
            <BreadcrumbLink>{search ? "Search" : categoryLabel(category)}</BreadcrumbLink>
          </BreadcrumbItem>
        )}
      </Breadcrumb>

      <Flex
        justify="space-between"
        align={["start", "end"]}
        direction={["column", "row"]}
        gap={4}
        mb={6}
      >
        <Box>
          <Heading size="xl">{title}</Heading>
          {status === "success" && (
            <Text color="gray.600" mt={1}>
              {products.length} {products.length === 1 ? "product" : "products"}
            </Text>
          )}
        </Box>

        <Flex align="center" gap={2}>
          <Text as="label" htmlFor="sort" fontSize="sm" color="gray.600" whiteSpace="nowrap">
            Sort by
          </Text>
          <Select
            id="sort"
            size="sm"
            borderRadius="md"
            w="190px"
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value === "featured" ? "" : e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </Select>
        </Flex>
      </Flex>

      <Flex gap={[6, 6, 10]} direction={["column", "column", "row"]} align="start">
        {/* Category filter: a sidebar on desktop, a row of chips that scrolls sideways on mobile */}
        <Stack
          as="nav"
          aria-label="Categories"
          direction={["row", "row", "column"]}
          spacing={[2, 2, 1]}
          w={["100%", "100%", "220px"]}
          flexShrink={0}
          overflowX={["auto", "auto", "visible"]}
          pb={[2, 2, 0]}
          position={["static", "static", "sticky"]}
          top={4}
        >
          <Text
            display={["none", "none", "block"]}
            fontSize="xs"
            fontWeight={700}
            textTransform="uppercase"
            letterSpacing="wider"
            color="gray.500"
            mb={2}
          >
            Categories
          </Text>
          {["", ...categories].map((value) => {
            const isActive = !search && value === category;
            return (
              <Button
                key={value || "all"}
                size="sm"
                flexShrink={0}
                justifyContent={["center", "center", "flex-start"]}
                variant={isActive ? "primary" : "ghost"}
                fontWeight={isActive ? 600 : 500}
                borderRadius={["full", "full", "md"]}
                border={["1px solid", "1px solid", "none"]}
                borderColor="gray.200"
                onClick={() => selectCategory(value)}
              >
                {value ? categoryLabel(value) : "All Products"}
              </Button>
            );
          })}
        </Stack>

        <Box flex="1" w="100%">
          {status === "loading" && (
            <SimpleGrid columns={[2, 2, 3, 4]} spacing={[3, 4, 6]}>
              {Array.from({ length: 8 }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </SimpleGrid>
          )}

          {status === "error" && (
            <EmptyState
              icon={PiWarningCircleLight}
              title="We couldn't load products"
              description="The server may be waking up. This can take a few seconds on the first visit."
            >
              <Button variant="primary" onClick={() => setRetryKey((k) => k + 1)}>
                Try Again
              </Button>
            </EmptyState>
          )}

          {status === "success" && products.length === 0 && (
            <EmptyState
              icon={PiMagnifyingGlassLight}
              title="No products found"
              description={
                search
                  ? `Nothing matches “${search}”. Try a different word or browse a category.`
                  : "There are no products in this category yet."
              }
            >
              <Button variant="primary" onClick={() => setSearchParams({})}>
                View All Products
              </Button>
            </EmptyState>
          )}

          {status === "success" && products.length > 0 && (
            <SimpleGrid columns={[2, 2, 3, 4]} spacing={[3, 4, 6]}>
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAdd={add}
                  isAdding={pendingId === product._id}
                />
              ))}
            </SimpleGrid>
          )}
        </Box>
      </Flex>
    </Box>
  );
};

export default Products;
