import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Icon,
  IconButton,
  Input,
  Link,
  SimpleGrid,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  PiChatCircleLight,
  PiCrownSimpleLight,
  PiDeviceMobileLight,
  PiGlobeLight,
  PiMapPinLight,
} from "react-icons/pi";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTiktok,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { CATEGORIES } from "../Utils/categories";
import { categoryLink } from "../Utils/format";

const highlights = [
  { icon: PiMapPinLight, title: "Find a Store", text: "Choose your store" },
  { icon: PiChatCircleLight, title: "Customer Service", text: "We're here to help 7 days a week" },
  { icon: PiDeviceMobileLight, title: "Get the App", text: "Shop on the go" },
  { icon: PiCrownSimpleLight, title: "AuraHaus Rewards", text: "Earn points on every order" },
];

const linkGroups = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/products" },
      ...CATEGORIES.map((c) => ({ label: c.label, to: categoryLink(c.value) })),
    ],
  },
  {
    title: "About AuraHaus",
    links: [
      { label: "Our Story" },
      { label: "Careers" },
      { label: "Our Values" },
      { label: "Sustainability" },
      { label: "Diversity, Equity & Inclusion" },
      { label: "Affiliates" },
    ],
  },
  {
    title: "My AuraHaus",
    links: [
      { label: "My Basket", to: "/cart" },
      { label: "AuraHaus Rewards" },
      { label: "Order Status" },
      { label: "Purchase History" },
      { label: "Account Settings" },
      { label: "Beauty Offers" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Customer Service" },
      { label: "Returns & Exchanges" },
      { label: "Delivery & Pickup Options" },
      { label: "Shipping" },
      { label: "Billing" },
      { label: "Accessibility" },
    ],
  },
];

const socials = [
  { label: "Instagram", icon: FaInstagram },
  { label: "Facebook", icon: FaFacebookF },
  { label: "Twitter", icon: FaTwitter },
  { label: "YouTube", icon: FaYoutube },
  { label: "Pinterest", icon: FaPinterestP },
  { label: "TikTok", icon: FaTiktok },
];

const FooterLink = ({ label, to }) =>
  to ? (
    <Link as={RouterLink} to={to} fontSize="sm" color="gray.300" _hover={{ color: "white" }}>
      {label}
    </Link>
  ) : (
    <Text fontSize="sm" color="gray.400">
      {label}
    </Text>
  );

const Newsletter = () => {
  const toast = useToast();
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "You're on the list!",
      description: "Look out for exclusive offers in your inbox.",
      status: "success",
    });
    setEmail("");
  };

  return (
    <Box as="form" onSubmit={handleSubmit}>
      <Text fontWeight={600} mb={2}>
        Get beauty news and exclusive offers
      </Text>
      <Flex gap={2}>
        <Input
          type="email"
          required
          aria-label="Email address"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          bg="white"
          color="gray.900"
          borderRadius="full"
          border="none"
        />
        <Button type="submit" colorScheme="brand" flexShrink={0}>
          Sign Up
        </Button>
      </Flex>
    </Box>
  );
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <Box as="footer" mt={16}>
      <Box bg="gray.100" textAlign="center" py={3} fontSize="sm" fontWeight={600}>
        Website feedback? Let us know ›
      </Box>

      <Box bg="gray.900" color="white">
        <Box maxW="1400px" mx="auto" px={[5, 6, 10]} py={[8, 10]}>
          <SimpleGrid columns={[1, 2, 2, 4]} spacing={6}>
            {highlights.map((item) => (
              <Flex key={item.title} gap={3} align="start">
                <Icon as={item.icon} boxSize={7} color="brand.300" flexShrink={0} />
                <Box>
                  <Text fontWeight={700} fontSize="sm">
                    {item.title}
                  </Text>
                  <Text fontSize="xs" color="gray.400">
                    {item.text}
                  </Text>
                </Box>
              </Flex>
            ))}
          </SimpleGrid>

          <Divider borderColor="whiteAlpha.300" my={8} />

          <SimpleGrid columns={[1, 1, 1, 2]} spacing={[6, 6, 6, 12]}>
            {/* Desktop: link columns */}
            <SimpleGrid columns={4} spacing={6} display={["none", "none", "none", "grid"]}>
              {linkGroups.map((group) => (
                <Stack key={group.title} spacing={2.5}>
                  <Text fontWeight={700} fontSize="sm" mb={1}>
                    {group.title}
                  </Text>
                  {group.links.map((link) => (
                    <FooterLink key={link.label} {...link} />
                  ))}
                </Stack>
              ))}
            </SimpleGrid>

            {/* Mobile: the same links in an accordion */}
            <Accordion allowToggle display={["block", "block", "block", "none"]}>
              {linkGroups.map((group) => (
                <AccordionItem key={group.title} borderColor="whiteAlpha.300">
                  <AccordionButton px={0} py={4} _hover={{ bg: "transparent" }}>
                    <Box as="span" flex="1" textAlign="left" fontWeight={600}>
                      {group.title}
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel px={0} pb={4}>
                    <Stack spacing={2.5}>
                      {group.links.map((link) => (
                        <FooterLink key={link.label} {...link} />
                      ))}
                    </Stack>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>

            <Stack spacing={8}>
              <Heading size="lg" fontWeight={500} lineHeight="1.3">
                Beauty that feels
                <br />
                like <Text as="span" color="brand.300">you</Text>.
              </Heading>
              <Newsletter />
              <Flex align="center" gap={2} fontSize="sm" color="gray.400">
                <Icon as={PiGlobeLight} boxSize={5} />
                United States · English
              </Flex>
            </Stack>
          </SimpleGrid>

          <Divider borderColor="whiteAlpha.300" my={8} />

          <Flex
            direction={["column-reverse", "column-reverse", "row"]}
            justify="space-between"
            align={["start", "start", "center"]}
            gap={5}
          >
            <Box fontSize="xs" color="gray.400">
              <Text>© {year} AuraHaus. All rights reserved.</Text>
              <Flex gap={4} mt={2} wrap="wrap">
                <Text>Privacy Policy</Text>
                <Text>Terms of Use</Text>
                <Text>Accessibility</Text>
                <Text>Sitemap</Text>
              </Flex>
            </Box>

            <Flex gap={1}>
              {socials.map((social) => (
                <IconButton
                  key={social.label}
                  aria-label={social.label}
                  icon={<social.icon />}
                  variant="ghost"
                  color="gray.300"
                  _hover={{ color: "white", bg: "whiteAlpha.200" }}
                />
              ))}
            </Flex>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
