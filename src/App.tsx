import { ChakraProvider } from "@chakra-ui/react";
import { LoginPage } from "./features/auth/pages/LoginPage";
import { MainLayout } from "./layouts/MainLayout";
import theme from "./theme";

function App() {
  return (
    <ChakraProvider theme={theme}>
      <MainLayout>
        <LoginPage />
      </MainLayout>
    </ChakraProvider>
  );
}

export default App;
