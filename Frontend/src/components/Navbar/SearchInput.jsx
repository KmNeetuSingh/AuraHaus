import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Flex,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Spinner,
  Text,
  useOutsideClick,
} from "@chakra-ui/react";
import { PiMagnifyingGlassLight, PiXBold } from "react-icons/pi";
import { api } from "../../Utils/api";
import { formatPrice } from "../../Utils/format";
import { categoryLabel } from "../../Utils/categories";

const MAX_SUGGESTIONS = 6;

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

function SearchInput() {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const query = term.trim();
  const debouncedQuery = useDebounce(query, 300);

  // Close the dropdown on a click outside it; it used to stay open
  useOutsideClick({ ref: containerRef, handler: () => setIsOpen(false) });

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    // params are URL-encoded, so searches like "lip & cheek" work
    api
      .get("/product", { params: { search: debouncedQuery } })
      .then(({ data }) => !cancelled && setResults(data.data || []))
      .catch(() => !cancelled && setResults([]))
      .finally(() => !cancelled && setIsLoading(false));

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  // Still typing, or waiting for the response: don't flash "No results"
  const isSearching = isLoading || query !== debouncedQuery;

  const goToProduct = (id) => {
    setIsOpen(false);
    setTerm("");
    navigate(`/products/${id}`);
  };

  const goToResults = () => {
    if (!query) return;
    setIsOpen(false);
    navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") goToResults();
    if (e.key === "Escape") setIsOpen(false);
  };

  const showDropdown = isOpen && query.length > 0;

  return (
    <Box ref={containerRef} position="relative" w="100%" role="search">
      <InputGroup size="md">
        <InputLeftElement pointerEvents="none" color="gray.500">
          <PiMagnifyingGlassLight size={20} />
        </InputLeftElement>
        <Input
          type="search"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search makeup, skincare, fragrance…"
          aria-label="Search products"
          borderRadius="full"
          bg="gray.50"
          borderColor="gray.200"
          _hover={{ borderColor: "gray.300" }}
          _focus={{ bg: "white" }}
          sx={{ "&::-webkit-search-cancel-button": { display: "none" } }}
        />
        {term && (
          <InputRightElement>
            <IconButton
              size="xs"
              variant="ghost"
              aria-label="Clear search"
              icon={<PiXBold />}
              onClick={() => {
                setTerm("");
                setResults([]);
              }}
            />
          </InputRightElement>
        )}
      </InputGroup>

      {showDropdown && (
        <Box
          position="absolute"
          top="calc(100% + 8px)"
          left={0}
          right={0}
          zIndex="dropdown"
          bg="white"
          borderRadius="xl"
          boxShadow="xl"
          border="1px solid"
          borderColor="gray.100"
          overflow="hidden"
        >
          {isSearching && results.length === 0 ? (
            <Flex align="center" gap={3} p={4} color="gray.600" fontSize="sm">
              <Spinner size="sm" color="brand.500" /> Searching…
            </Flex>
          ) : results.length === 0 ? (
            <Box p={4} fontSize="sm" color="gray.600">
              No products match “{query}”.
            </Box>
          ) : (
            <>
              <Box as="ul" listStyleType="none" maxH="360px" overflowY="auto">
                {results.slice(0, MAX_SUGGESTIONS).map((product) => (
                  <Flex
                    as="li"
                    key={product._id}
                    align="center"
                    gap={3}
                    px={4}
                    py={2.5}
                    cursor="pointer"
                    _hover={{ bg: "gray.50" }}
                    onClick={() => goToProduct(product._id)}
                  >
                    <Image
                      src={product.images?.[0]}
                      alt=""
                      boxSize="44px"
                      objectFit="contain"
                      bg="gray.50"
                      borderRadius="md"
                      flexShrink={0}
                    />
                    <Box flex="1" minW={0}>
                      <Text fontSize="sm" fontWeight={500} noOfLines={1}>
                        {product.title}
                      </Text>
                      <Text fontSize="xs" color="gray.500">
                        {categoryLabel(product.category)}
                      </Text>
                    </Box>
                    <Text fontSize="sm" fontWeight={600}>
                      {formatPrice(product.price)}
                    </Text>
                  </Flex>
                ))}
              </Box>
              <Box
                as="button"
                type="button"
                w="100%"
                textAlign="left"
                px={4}
                py={3}
                fontSize="sm"
                fontWeight={600}
                color="brand.600"
                borderTop="1px solid"
                borderColor="gray.100"
                _hover={{ bg: "brand.50" }}
                onClick={goToResults}
              >
                See all {results.length} {results.length === 1 ? "result" : "results"} for “{query}” →
              </Box>
            </>
          )}
        </Box>
      )}
    </Box>
  );
}

export default SearchInput;
