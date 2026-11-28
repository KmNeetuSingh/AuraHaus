import { extendTheme } from "@chakra-ui/react";

// AuraHaus design tokens: a warm rose accent on a clean black-and-white base
const theme = extendTheme({
  colors: {
    brand: {
      50: "#fdf2f5",
      100: "#f9dde5",
      200: "#f1b8c9",
      300: "#e68ea8",
      400: "#d66688",
      500: "#c0476d",
      600: "#a03557",
      700: "#7f2944",
      800: "#5c1e31",
      900: "#3a131f",
    },
  },
  fonts: {
    heading: `'Playfair Display', Georgia, 'Times New Roman', serif`,
    body: `'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: "white",
        color: "gray.800",
        WebkitFontSmoothing: "antialiased",
        overflowX: "hidden",
      },
      "::selection": { bg: "brand.100" },
      a: { _focusVisible: { outline: "2px solid", outlineColor: "brand.400", outlineOffset: "2px" } },
    },
  },
  components: {
    Button: {
      baseStyle: { borderRadius: "full", fontWeight: 600 },
      variants: {
        primary: {
          bg: "gray.900",
          color: "white",
          _hover: { bg: "brand.600", _disabled: { bg: "gray.900" } },
          _active: { bg: "brand.700" },
        },
        secondary: {
          bg: "white",
          color: "gray.900",
          border: "1px solid",
          borderColor: "gray.900",
          _hover: { bg: "gray.50", _disabled: { bg: "white" } },
          _active: { bg: "gray.100" },
        },
      },
    },
    Heading: {
      baseStyle: { fontWeight: 600, letterSpacing: "-0.01em" },
    },
    Input: {
      defaultProps: { focusBorderColor: "brand.400" },
    },
    Select: {
      defaultProps: { focusBorderColor: "brand.400" },
    },
  },
});

export default theme;
