import { useEffect, useRef, useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Divider,
  Flex,
  Grid,
  Heading,
  Icon,
  Stack,
  Text,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  PiBasketLight,
  PiConfettiLight,
  PiCrownSimpleLight,
  PiWarningCircleLight,
} from "react-icons/pi";
import {
  clearCart,
  getCartItems,
  removeFromCart,
  updateCartQuantity,
} from "../Redux/Cart/action";
import { api, getErrorMessage } from "../Utils/api";
import { formatPrice } from "../Utils/format";
import CartItem from "../components/Cart/CartItem";
import EmptyState from "../components/EmptyState";
import PageLoader from "../components/PageLoader";

const TAX_RATE = 0.08;

const SummaryRow = ({ label, value, ...props }) => (
  <Flex justify="space-between" {...props}>
    <Text>{label}</Text>
    <Text>{value}</Text>
  </Flex>
);

const CartPage = () => {
  const dispatch = useDispatch();
  const toast = useToast();
  const { items, loading, error } = useSelector((state) => state.cartData);
  const { username } = useSelector((state) => state.loginState);

  // productId -> product (undefined while loading, null if it was deleted)
  const [products, setProducts] = useState({});
  const [busyId, setBusyId] = useState(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderTotal, setOrderTotal] = useState(null);
  const confirm = useDisclosure();
  const cancelRef = useRef();

  useEffect(() => {
    dispatch(getCartItems());
  }, [dispatch]);

  // Load details for any products we haven't fetched yet, all at once
  useEffect(() => {
    const missing = items.map((item) => item.productId).filter((id) => !(id in products));
    if (!missing.length) return;
    let cancelled = false;

    Promise.all(
      missing.map((id) =>
        api
          .get(`/product/${id}`)
          .then(({ data }) => [id, data.Product || null])
          .catch((err) => [id, err.response?.status === 404 ? null : undefined])
      )
    ).then((entries) => {
      if (cancelled) return;
      // Keep only results that loaded or were confirmed missing. Network errors stay
      // "loading" instead of falsely showing the item as unavailable.
      const settled = entries.filter(([, product]) => product !== undefined);
      if (settled.length) setProducts((prev) => ({ ...prev, ...Object.fromEntries(settled) }));
    });

    return () => {
      cancelled = true;
    };
  }, [items, products]);

  const lines = items.map((item) => ({ item, product: products[item.productId] }));
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  // Price × quantity. The old subtotal counted each product once, whatever its quantity.
  const subtotal = lines.reduce(
    (sum, { item, product }) => sum + (product ? Number(product.price) * item.quantity : 0),
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const isPricing = lines.some(({ product }) => product === undefined);

  const runItemAction = async (productId, action) => {
    setBusyId(productId);
    try {
      await dispatch(action);
    } catch (err) {
      toast({ title: "Couldn't update your basket", description: getErrorMessage(err), status: "error" });
    } finally {
      setBusyId(null);
    }
  };

  const handleQuantityChange = (productId, quantity) =>
    runItemAction(productId, updateCartQuantity(productId, quantity));

  const handleRemove = (productId) => runItemAction(productId, removeFromCart(productId));

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await dispatch(clearCart(items));
      setOrderTotal(total);
      confirm.onClose();
    } catch (err) {
      toast({ title: "Checkout failed", description: getErrorMessage(err), status: "error" });
      dispatch(getCartItems({ silent: true }));
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (orderTotal !== null) {
    return (
      <EmptyState
        icon={PiConfettiLight}
        title={`Thank you${username ? `, ${username}` : ""}!`}
        description={`Your order of ${formatPrice(orderTotal)} has been placed. We'll email you when it ships.`}
      >
        <Button as={RouterLink} to="/products" variant="primary">
          Continue Shopping
        </Button>
      </EmptyState>
    );
  }

  if (loading && !items.length) return <PageLoader />;

  if (error && !items.length) {
    return (
      <EmptyState
        icon={PiWarningCircleLight}
        title="We couldn't load your basket"
        description="Please check your connection and try again."
      >
        <Button variant="primary" onClick={() => dispatch(getCartItems())}>
          Try Again
        </Button>
      </EmptyState>
    );
  }

  if (!items.length) {
    return (
      <EmptyState
        icon={PiBasketLight}
        title="Your basket is empty"
        description="Looks like you haven't added anything yet. Explore our bestsellers and new arrivals."
      >
        <Button as={RouterLink} to="/products" variant="primary">
          Start Shopping
        </Button>
      </EmptyState>
    );
  }

  return (
    <Box maxW="1200px" mx="auto" px={[4, 6, 10]} py={[6, 8, 10]}>
      <Heading size="xl">Your Basket</Heading>
      <Text color="gray.600" mt={1}>
        {itemCount} {itemCount === 1 ? "item" : "items"} · Free standard shipping
      </Text>

      <Grid templateColumns={["1fr", "1fr", "1fr 360px"]} gap={[6, 8, 12]} mt={6} alignItems="start">
        <Box borderTop="1px solid" borderColor="gray.100">
          {lines.map(({ item, product }) => (
            <CartItem
              key={item._id || item.productId}
              item={item}
              product={product}
              isBusy={busyId === item.productId}
              onQuantityChange={(qty) => handleQuantityChange(item.productId, qty)}
              onRemove={() => handleRemove(item.productId)}
            />
          ))}
        </Box>

        <Stack spacing={4} position={["static", "static", "sticky"]} top={6}>
          <Box border="1px solid" borderColor="gray.200" borderRadius="xl" p={6}>
            <Heading size="md" mb={5}>
              Order Summary
            </Heading>
            <Stack spacing={3} fontSize="sm">
              <SummaryRow label={`Subtotal (${itemCount})`} value={formatPrice(subtotal)} />
              <SummaryRow label="Shipping" value="Free" color="green.700" />
              <SummaryRow label="Estimated tax (8%)" value={formatPrice(tax)} />
              <Divider />
              <SummaryRow
                label="Estimated total"
                value={formatPrice(total)}
                fontSize="lg"
                fontWeight={700}
              />
            </Stack>
            <Button
              variant="primary"
              size="lg"
              w="100%"
              mt={6}
              onClick={confirm.onOpen}
              isDisabled={isPricing || busyId !== null}
            >
              Checkout
            </Button>
            <Text fontSize="xs" color="gray.500" mt={3} textAlign="center">
              Final taxes are calculated at checkout.
            </Text>
          </Box>

          <Flex gap={3} align="start" bg="brand.50" borderRadius="xl" p={5}>
            <Icon as={PiCrownSimpleLight} boxSize={6} color="brand.600" mt={0.5} />
            <Box>
              <Text fontWeight={600} fontSize="sm">
                AuraHaus Rewards
              </Text>
              <Text fontSize="sm" color="gray.700">
                You&apos;ll earn {Math.floor(subtotal)} points with this order.
              </Text>
            </Box>
          </Flex>
        </Stack>
      </Grid>

      <AlertDialog
        isOpen={confirm.isOpen}
        leastDestructiveRef={cancelRef}
        onClose={confirm.onClose}
        isCentered
      >
        <AlertDialogOverlay>
          <AlertDialogContent borderRadius="xl" mx={4}>
            <AlertDialogHeader>Place your order?</AlertDialogHeader>
            <AlertDialogBody>
              You&apos;re about to order {itemCount} {itemCount === 1 ? "item" : "items"} for{" "}
              <b>{formatPrice(total)}</b>.
            </AlertDialogBody>
            <AlertDialogFooter gap={3}>
              <Button ref={cancelRef} variant="secondary" onClick={confirm.onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleCheckout}
                isLoading={isCheckingOut}
                loadingText="Placing order"
              >
                Place Order
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
};

export default CartPage;
