import { Flex, Heading, Icon, Stack, Text } from "@chakra-ui/react";

// Friendly placeholder for empty baskets, no search results, errors and 404s
const EmptyState = ({ icon, title, description, children, minH = "45vh" }) => (
  <Flex minH={minH} align="center" justify="center" px={6} py={12}>
    <Stack spacing={4} align="center" textAlign="center" maxW="md">
      {icon && (
        <Flex
          w={16}
          h={16}
          align="center"
          justify="center"
          borderRadius="full"
          bg="brand.50"
          color="brand.600"
        >
          <Icon as={icon} boxSize={8} />
        </Flex>
      )}
      <Heading size="md">{title}</Heading>
      {description && <Text color="gray.600">{description}</Text>}
      {children && (
        <Flex gap={3} wrap="wrap" justify="center" pt={2}>
          {children}
        </Flex>
      )}
    </Stack>
  </Flex>
);

export default EmptyState;
