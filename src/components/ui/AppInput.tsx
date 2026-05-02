import {
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  type InputProps,
} from "@chakra-ui/react";

type AppInputProps = InputProps & {
  label: string;
  error?: string;
};

export function AppInput({ label, error, id, ...props }: AppInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <FormControl isInvalid={Boolean(error)}>
      <FormLabel htmlFor={inputId} fontWeight="medium">
        {label}
      </FormLabel>
      <Input
        id={inputId}
        size="lg"
        borderRadius="xl"
        focusBorderColor="brand.400"
        bg="white"
        _dark={{ bg: "gray.800", borderColor: "gray.700" }}
        {...props}
      />
      {error ? <FormErrorMessage>{error}</FormErrorMessage> : null}
    </FormControl>
  );
}
