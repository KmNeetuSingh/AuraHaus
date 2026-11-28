import { useCallback, useMemo, useState } from "react";
import {
  Box,
  Button,
  Divider,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
} from "@chakra-ui/react";
import { AuthModalContext } from "./authModalContext";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

const copy = {
  login: {
    title: "Welcome back",
    subtitle: "Sign in for free standard shipping on every order.",
    switchPrompt: "New to AuraHaus?",
    switchLabel: "Create an account",
  },
  signup: {
    title: "Create your account",
    subtitle: "Join AuraHaus Rewards to earn points and get free standard shipping.",
    switchPrompt: "Already have an account?",
    switchLabel: "Sign in",
  },
};

// Renders a single auth modal for the whole app. Sign-in and sign-up are two modes of the
// same modal, so switching between them no longer stacks one modal on top of another.
const AuthModalProvider = ({ children }) => {
  const [mode, setMode] = useState(null); // null | "login" | "signup"

  const openLogin = useCallback(() => setMode("login"), []);
  const openSignup = useCallback(() => setMode("signup"), []);
  const close = useCallback(() => setMode(null), []);

  const value = useMemo(() => ({ openLogin, openSignup }), [openLogin, openSignup]);
  const text = copy[mode || "login"];

  return (
    <AuthModalContext.Provider value={value}>
      {children}

      <Modal isOpen={Boolean(mode)} onClose={close} isCentered size="md">
        <ModalOverlay bg="blackAlpha.500" backdropFilter="blur(3px)" />
        <ModalContent borderRadius="2xl" mx={4}>
          <ModalHeader pb={0} pt={7}>
            <Heading size="lg">{text.title}</Heading>
            <Text mt={1} fontSize="sm" fontWeight="normal" color="gray.600">
              {text.subtitle}
            </Text>
          </ModalHeader>
          <ModalCloseButton top={4} right={4} />

          <ModalBody pt={5} pb={7}>
            {mode === "signup" ? (
              <SignupForm onSuccess={close} onNeedsLogin={openLogin} />
            ) : (
              <LoginForm onSuccess={close} />
            )}

            <Divider my={5} />
            <Box textAlign="center" fontSize="sm">
              <Text as="span" color="gray.600">
                {text.switchPrompt}{" "}
              </Text>
              <Button
                variant="link"
                size="sm"
                colorScheme="brand"
                onClick={mode === "signup" ? openLogin : openSignup}
              >
                {text.switchLabel}
              </Button>
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>
    </AuthModalContext.Provider>
  );
};

export default AuthModalProvider;
