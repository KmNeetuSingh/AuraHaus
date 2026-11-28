import { HStack, IconButton, Text } from "@chakra-ui/react";
import { AddIcon, MinusIcon } from "@chakra-ui/icons";

const QuantityStepper = ({ value, onChange, min = 1, max = 10, isDisabled, size = "sm" }) => (
  <HStack
    spacing={0}
    border="1px solid"
    borderColor="gray.300"
    borderRadius="full"
    w="fit-content"
  >
    <IconButton
      aria-label="Decrease quantity"
      icon={<MinusIcon boxSize={2.5} />}
      size={size}
      variant="ghost"
      onClick={() => onChange(value - 1)}
      isDisabled={isDisabled || value <= min}
    />
    <Text minW="2rem" textAlign="center" fontWeight={600} fontSize="sm" aria-live="polite">
      {value}
    </Text>
    <IconButton
      aria-label="Increase quantity"
      icon={<AddIcon boxSize={2.5} />}
      size={size}
      variant="ghost"
      onClick={() => onChange(value + 1)}
      isDisabled={isDisabled || value >= max}
    />
  </HStack>
);

export default QuantityStepper;
