import {
  Box,
  Flex,
  Heading,
  IconButton,
  Text,
  useColorMode,
} from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { type ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
};

const pulse = keyframes`
  0% { transform: translateY(0px); filter: brightness(1); }
  50% { transform: translateY(-6px); filter: brightness(1.12); }
  100% { transform: translateY(0px); filter: brightness(1); }
`;

export function MainLayout({ children }: MainLayoutProps) {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Flex minH="100vh" direction="column">
      <Flex
        as="header"
        align="center"
        justify="space-between"
        px={{ base: 4, md: 8 }}
        py={4}
        borderBottomWidth="1px"
        borderColor="blackAlpha.100"
        _dark={{ borderColor: "whiteAlpha.200" }}
      >
        <Heading size="md" bgGradient="linear(to-r, brand.500, blue.400)" bgClip="text">
          Dio Bank Portal
        </Heading>

        <IconButton
          aria-label={colorMode === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
          icon={<Box as="span">{colorMode === "light" ? "🌙" : "☀️"}</Box>}
          onClick={toggleColorMode}
          variant="outline"
          borderRadius="full"
        />
      </Flex>

      <Flex as="main" flex="1" align="center" justify="center" p={{ base: 4, md: 8 }}>
        <Box
          position="absolute"
          top={{ base: "18%", md: "22%" }}
          left={{ base: "8%", md: "12%" }}
          w={{ base: "120px", md: "180px" }}
          h={{ base: "120px", md: "180px" }}
          borderRadius="full"
          bgGradient="linear(to-br, brand.300, blue.300)"
          filter="blur(18px)"
          opacity={0.35}
          animation={`${pulse} 5.5s ease-in-out infinite`}
          pointerEvents="none"
        />
        <Box
          position="absolute"
          bottom={{ base: "10%", md: "14%" }}
          right={{ base: "10%", md: "16%" }}
          w={{ base: "100px", md: "160px" }}
          h={{ base: "100px", md: "160px" }}
          borderRadius="full"
          bgGradient="linear(to-br, purple.300, pink.300)"
          filter="blur(18px)"
          opacity={0.25}
          animation={`${pulse} 7s ease-in-out infinite`}
          pointerEvents="none"
        />

        <Box position="relative" zIndex={1} w="full" maxW="430px">
          {children}
        </Box>
      </Flex>

      <Text textAlign="center" py={4} fontSize="sm" color="gray.500">
        Feito com React + TypeScript + Chakra UI
      </Text>
    </Flex>
  );
}
