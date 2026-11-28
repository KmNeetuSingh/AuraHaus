import { ChakraProvider } from "@chakra-ui/react";
import AllRoutes from "./Routers/AllRoutes";
import AuthModalProvider from "./components/Auth/AuthModalProvider";
import theme from "./theme";

const toastOptions = {
  defaultOptions: { position: "top", duration: 3000, isClosable: true },
};

function App() {
  return (
    <ChakraProvider theme={theme} toastOptions={toastOptions}>
      <AuthModalProvider>
        <AllRoutes />
      </AuthModalProvider>
    </ChakraProvider>
  );
}

export default App;
