import { forwardRef } from "react";
import {
  Badge,
  Box,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Grid,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Stack,
  Text,
  Tooltip,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { ChevronDownIcon, HamburgerIcon } from "@chakra-ui/icons";
import {
  PiBasketLight,
  PiCalendarStarLight,
  PiDropLight,
  PiHouseLight,
  PiImagesLight,
  PiPaintBrushBroadLight,
  PiSignOutLight,
  PiSparkleLight,
  PiStorefrontLight,
  PiUserCircleLight,
  PiUsersThreeLight,
} from "react-icons/pi";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SearchInput from "./SearchInput";
import Logo from "./Logo";
import { logoutUser } from "../../Redux/Login/actions";
import { useAuthModal } from "../Auth/authModalContext";
import { CATEGORIES } from "../../Utils/categories";
import { categoryLink } from "../../Utils/format";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning ☀️";
  if (hour < 18) return "Good afternoon 🌸";
  return "Good evening 🌙";
};

const services = [
  { icon: PiPaintBrushBroadLight, title: "Makeup Services", text: "One-on-one makeup application or beauty lesson" },
  { icon: PiDropLight, title: "Skincare Services", text: "Hydrating and exfoliating facial treatments" },
  { icon: PiSparkleLight, title: "Waxing Services", text: "Expert grooming for brows, upper lip, or chin" },
  { icon: PiCalendarStarLight, title: "Events", text: "Learn about brands and try new products in store" },
];

const community = [
  { icon: PiHouseLight, title: "Community Home", text: "Ask questions, join challenges, and get recommendations" },
  { icon: PiUsersThreeLight, title: "Groups", text: "Discover topics tailored to your beauty interests" },
  { icon: PiImagesLight, title: "Gallery", text: "Share photos and get inspired by fellow beauty lovers" },
];

// forwardRef: PopoverTrigger needs a ref on its child to position the popover
const NavTrigger = forwardRef(({ icon, title, subtitle, ...props }, ref) => (
  <Button ref={ref} variant="ghost" h="auto" py={2} px={3} borderRadius="lg" fontWeight={500} {...props}>
    <Flex align="center" gap={2.5} textAlign="left">
      <Icon as={icon} boxSize={7} />
      <Box lineHeight="short">
        <Text fontSize="sm" fontWeight={600}>
          {title}
        </Text>
        {subtitle && (
          <Text fontSize="xs" color="gray.500" fontWeight={400}>
            {subtitle}
          </Text>
        )}
      </Box>
    </Flex>
  </Button>
));
NavTrigger.displayName = "NavTrigger";

const InfoList = ({ items }) => (
  <Stack spacing={1}>
    {items.map((item) => (
      <Flex key={item.title} gap={3} align="center" p={2} borderRadius="md" _hover={{ bg: "gray.50" }}>
        <Flex boxSize={10} flexShrink={0} align="center" justify="center" borderRadius="full" bg="brand.50" color="brand.600">
          <Icon as={item.icon} boxSize={5} />
        </Flex>
        <Box>
          <Text fontSize="sm" fontWeight={600}>
            {item.title}
          </Text>
          <Text fontSize="xs" color="gray.500">
            {item.text}
          </Text>
        </Box>
      </Flex>
    ))}
  </Stack>
);

const Navbar1 = () => {
  const { isLogin, username } = useSelector((state) => state.loginState);
  const cartCount = useSelector((state) =>
    state.cartData.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();
  const { openLogin, openSignup } = useAuthModal();
  const drawer = useDisclosure();

  // Logs out without a full page reload, and only clears our own key (not all of localStorage)
  const handleLogout = () => {
    dispatch(logoutUser());
    drawer.onClose();
    toast({ title: "You've been signed out", status: "info" });
    navigate("/");
  };

  const openAuth = (open) => () => {
    drawer.onClose();
    open();
  };

  return (
    <Box bg="white" borderBottom="1px solid" borderColor="gray.100">
      <Grid
        maxW="1400px"
        mx="auto"
        px={[3, 4, 6, 8]}
        py={[2.5, 3, 3, 4]}
        gap={[2, 3, 3, 8]}
        alignItems="center"
        templateColumns={["1fr auto", "1fr auto", "1fr auto", "auto minmax(0, 1fr) auto"]}
        templateAreas={[
          `"logo actions" "search search"`,
          `"logo actions" "search search"`,
          `"logo actions" "search search"`,
          `"logo search actions"`,
        ]}
      >
        <Flex gridArea="logo" align="center" gap={1}>
          <IconButton
            display={["inline-flex", "inline-flex", "inline-flex", "none"]}
            aria-label="Open menu"
            icon={<HamburgerIcon boxSize={5} />}
            variant="ghost"
            onClick={drawer.onOpen}
          />
          <Logo />
        </Flex>

        <Box gridArea="search" maxW={["100%", "100%", "100%", "560px"]} w="100%" justifySelf="center">
          <SearchInput />
        </Box>

        <Flex gridArea="actions" align="center" justify="flex-end" gap={1}>
          <Flex display={["none", "none", "none", "flex"]} align="center" gap={1}>
            <Popover trigger="hover" placement="bottom-end" openDelay={100}>
              <PopoverTrigger>
                <NavTrigger icon={PiStorefrontLight} title="Stores & Services" subtitle="Choose your store" />
              </PopoverTrigger>
              <PopoverContent w="340px" borderRadius="xl" boxShadow="xl">
                <PopoverArrow />
                <PopoverBody p={4}>
                  <InfoList items={services} />
                </PopoverBody>
              </PopoverContent>
            </Popover>

            <Popover trigger="hover" placement="bottom-end" openDelay={100}>
              <PopoverTrigger>
                <NavTrigger icon={PiUsersThreeLight} title="Community" />
              </PopoverTrigger>
              <PopoverContent w="340px" borderRadius="xl" boxShadow="xl">
                <PopoverArrow />
                <PopoverBody p={4}>
                  <InfoList items={community} />
                </PopoverBody>
              </PopoverContent>
            </Popover>

            {isLogin ? (
              <Menu placement="bottom-end">
                <MenuButton as={Button} variant="ghost" h="auto" py={2} px={3} borderRadius="lg" rightIcon={<ChevronDownIcon />}>
                  <Flex align="center" gap={2.5} textAlign="left">
                    <Icon as={PiUserCircleLight} boxSize={7} />
                    <Box lineHeight="short">
                      <Text fontSize="sm" fontWeight={600} maxW="120px" noOfLines={1}>
                        Hi, {username || "there"}
                      </Text>
                      <Text fontSize="xs" color="gray.500" fontWeight={400}>
                        Account
                      </Text>
                    </Box>
                  </Flex>
                </MenuButton>
                <MenuList borderRadius="xl" boxShadow="xl" fontSize="sm">
                  <MenuItem as={RouterLink} to="/cart" icon={<PiBasketLight size={18} />}>
                    My Basket
                  </MenuItem>
                  <MenuItem as={RouterLink} to="/products" icon={<PiSparkleLight size={18} />}>
                    Shop All Products
                  </MenuItem>
                  <MenuDivider />
                  <MenuItem icon={<PiSignOutLight size={18} />} onClick={handleLogout}>
                    Sign Out
                  </MenuItem>
                </MenuList>
              </Menu>
            ) : (
              <Popover trigger="hover" placement="bottom-end" openDelay={100}>
                <PopoverTrigger>
                  <NavTrigger icon={PiUserCircleLight} title="Sign In" subtitle="for FREE shipping 🚚" onClick={openLogin} />
                </PopoverTrigger>
                <PopoverContent w="320px" borderRadius="xl" boxShadow="xl">
                  <PopoverArrow />
                  <PopoverBody p={5}>
                    <Text fontWeight={700}>{greeting()}</Text>
                    <Text fontSize="sm" color="gray.600" mt={1} mb={4}>
                      Sign in for <b>free standard shipping</b> on all orders.
                    </Text>
                    <Flex gap={2}>
                      <Button variant="primary" flex="1" onClick={openLogin}>
                        Sign In
                      </Button>
                      <Button variant="secondary" flex="1" onClick={openSignup}>
                        Create Account
                      </Button>
                    </Flex>
                  </PopoverBody>
                </PopoverContent>
              </Popover>
            )}
          </Flex>

          <Tooltip label="Basket" hasArrow openDelay={300}>
            <Box position="relative">
              <IconButton
                as={RouterLink}
                to="/cart"
                aria-label={`Basket, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
                icon={<PiBasketLight size={28} />}
                variant="ghost"
                size="lg"
              />
              {cartCount > 0 && (
                <Badge
                  position="absolute"
                  top="2px"
                  right="2px"
                  minW="20px"
                  h="20px"
                  px={1}
                  borderRadius="full"
                  bg="brand.500"
                  color="white"
                  fontSize="11px"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  pointerEvents="none"
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </Badge>
              )}
            </Box>
          </Tooltip>
        </Flex>
      </Grid>

      {/* Mobile menu */}
      <Drawer isOpen={drawer.isOpen} placement="left" onClose={drawer.onClose} size="xs">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="1px">
            <Logo onClick={drawer.onClose} />
          </DrawerHeader>
          <DrawerBody py={5}>
            <Box bg="gray.50" borderRadius="xl" p={4} mb={6}>
              {isLogin ? (
                <>
                  <Text fontWeight={700}>Hi, {username || "there"} ✌🏽</Text>
                  <Button mt={3} size="sm" variant="secondary" leftIcon={<PiSignOutLight />} onClick={handleLogout}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Text fontWeight={700}>{greeting()}</Text>
                  <Text fontSize="sm" color="gray.600" mt={1}>
                    Sign in for free standard shipping.
                  </Text>
                  <Flex gap={2} mt={3}>
                    <Button size="sm" variant="primary" flex="1" onClick={openAuth(openLogin)}>
                      Sign In
                    </Button>
                    <Button size="sm" variant="secondary" flex="1" onClick={openAuth(openSignup)}>
                      Join
                    </Button>
                  </Flex>
                </>
              )}
            </Box>

            <Text fontSize="xs" fontWeight={700} color="gray.500" textTransform="uppercase" letterSpacing="wider" mb={2}>
              Shop by Category
            </Text>
            <Stack spacing={0} divider={<Divider />}>
              {[{ label: "All Products", value: "" }, ...CATEGORIES].map((cat) => (
                <Box
                  key={cat.label}
                  as={RouterLink}
                  to={cat.value ? categoryLink(cat.value) : "/products"}
                  onClick={drawer.onClose}
                  py={3}
                  fontWeight={500}
                  _hover={{ color: "brand.600" }}
                >
                  {cat.label}
                </Box>
              ))}
            </Stack>

            <Button
              as={RouterLink}
              to="/cart"
              onClick={drawer.onClose}
              variant="primary"
              w="100%"
              mt={6}
              leftIcon={<PiBasketLight size={20} />}
            >
              View Basket{cartCount > 0 ? ` (${cartCount})` : ""}
            </Button>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};

export default Navbar1;
