import { Box, type BoxProps } from "@chakra-ui/react";
import { type ReactNode } from "react";

type AppCardProps = BoxProps & {
  children: ReactNode;
};

export function AppCard({ children, ...props }: AppCardProps) {
  return (
    <Box
      borderRadius="2xl"
      borderWidth="1px"
      borderColor="blackAlpha.100"
      bg="white"
      shadow="xl"
      _dark={{
        bg: "gray.800",
        borderColor: "whiteAlpha.200",
      }}
      {...props}
    >
      {children}
    </Box>
  );
}
