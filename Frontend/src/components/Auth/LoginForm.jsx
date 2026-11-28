import { useState } from "react";
import {
  Alert,
  AlertIcon,
  Button,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Text,
  useToast,
} from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import { loginUser } from "../../Redux/Login/actions";
import PasswordInput from "./PasswordInput";

const LoginForm = ({ onSuccess }) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    // Wait for the real result. The old code checked isLogin straight after dispatching,
    // so a correct login showed "Wrong Credentials" on the first try.
    const result = await dispatch(loginUser(credentials));
    setIsSubmitting(false);

    if (result.success) {
      toast({ title: result.message, status: "success" });
      onSuccess?.();
    } else {
      setError(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={4}>
        {error && (
          <Alert status="error" borderRadius="md" fontSize="sm">
            <AlertIcon />
            {error}
          </Alert>
        )}

        <FormControl isRequired>
          <FormLabel fontSize="sm">Email address</FormLabel>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={credentials.email}
            onChange={handleChange}
            autoFocus
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontSize="sm">Password</FormLabel>
          <PasswordInput
            name="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={credentials.password}
            onChange={handleChange}
          />
        </FormControl>

        <Text fontSize="xs" color="gray.500">
          By signing in, you agree to the AuraHaus Terms of Use and Privacy Policy.
        </Text>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          loadingText="Signing in"
        >
          Sign In
        </Button>
      </Stack>
    </form>
  );
};

export default LoginForm;
