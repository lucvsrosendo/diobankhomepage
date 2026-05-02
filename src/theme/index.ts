import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: "'Inter', sans-serif",
    body: "'Inter', sans-serif",
  },
  colors: {
    brand: {
      50: "#e6f1ff",
      100: "#bfd8ff",
      200: "#95bdff",
      300: "#6ba2ff",
      400: "#4188ff",
      500: "#276ee6",
      600: "#1d56b4",
      700: "#133f82",
      800: "#092951",
      900: "#001421",
    },
  },
  styles: {
    global: {
      body: {
        bg: "gray.50",
        color: "gray.800",
        _dark: {
          bg: "gray.900",
          color: "gray.100",
        },
      },
    },
  },
});

export default theme;
