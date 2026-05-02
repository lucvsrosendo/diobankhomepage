import { Button, type ButtonProps } from "@chakra-ui/react";
import { type ReactNode } from "react";

type AppButtonProps = ButtonProps & {
  children: ReactNode;
};

export function AppButton({ children, ...props }: AppButtonProps) {
  return (
    <Button
      colorScheme="blue"
      bgGradient="linear(to-r, brand.500, blue.500)"
      color="white"
      _hover={{
        bgGradient: "linear(to-r, brand.600, blue.600)",
        transform: "translateY(-1px)",
      }}
      _active={{ transform: "translateY(0)" }}
      transition="all 0.2s"
      {...props}
    >
      {children}
    </Button>
  );
}
