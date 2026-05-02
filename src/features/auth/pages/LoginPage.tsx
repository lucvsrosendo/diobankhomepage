import { type FormEvent, useState } from "react";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { AppButton } from "../../../components/ui/AppButton";
import { AppCard } from "../../../components/ui/AppCard";
import { AppInput } from "../../../components/ui/AppInput";

type LoginFormValues = {
  email: string;
  password: string;
};

type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

export function LoginPage() {
  const [values, setValues] = useState<LoginFormValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<LoginFormErrors>({});

  function handleChange(field: keyof LoginFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validateForm() {
    const nextErrors: LoginFormErrors = {};

    if (!values.email.includes("@")) {
      nextErrors.email = "Informe um e-mail valido.";
    }

    if (values.password.length < 6) {
      nextErrors.password = "A senha deve ter ao menos 6 caracteres.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) return;

    alert("Login validado com sucesso.");
  }

  return (
    <AppCard p={{ base: 6, md: 8 }}>
      <Box as="form" onSubmit={handleSubmit}>
        <Flex direction="column" gap={6}>
        <Box>
          <Heading size="lg" mb={2}>
            Bem-vindo de volta
          </Heading>
          <Text color="gray.500" _dark={{ color: "gray.400" }}>
            Acesse seu dashboard para acompanhar sua conta digital.
          </Text>
        </Box>

        <AppInput
          label="E-mail"
          type="email"
          placeholder="voce@exemplo.com"
          value={values.email}
          error={errors.email}
          onChange={(event) => handleChange("email", event.target.value)}
          autoComplete="email"
          isRequired
        />

        <AppInput
          label="Senha"
          type="password"
          placeholder="Digite sua senha"
          value={values.password}
          error={errors.password}
          onChange={(event) => handleChange("password", event.target.value)}
          autoComplete="current-password"
          isRequired
        />

        <AppButton type="submit" size="lg" w="full">
          Entrar
        </AppButton>
        </Flex>
      </Box>
    </AppCard>
  );
}
