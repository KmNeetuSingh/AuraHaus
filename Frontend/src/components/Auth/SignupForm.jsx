import { useState } from "react";
import {
  Alert,
  AlertIcon,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  SimpleGrid,
  Stack,
  useToast,
} from "@chakra-ui/react";
import { useDispatch } from "react-redux";
import { api, getErrorMessage } from "../../Utils/api";
import { loginUser } from "../../Redux/Login/actions";
import PasswordInput from "./PasswordInput";

const emptyForm = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  phone: "",
  zip: "",
};

const validate = (form) => {
  const errors = {};
  if (form.username.trim().length < 2) errors.username = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (form.password.length < 6) errors.password = "Use at least 6 characters.";
  if (form.password !== form.confirmPassword)
    errors.confirmPassword = "Passwords do not match.";
  if (!/^\d{7,15}$/.test(form.phone)) errors.phone = "Digits only, 7 to 15 numbers.";
  if (!/^\d{4,10}$/.test(form.zip)) errors.zip = "Digits only, 4 to 10 numbers.";
  return errors;
};

const SignupForm = ({ onSuccess, onNeedsLogin }) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setIsSubmitting(true);
    try {
      await api.post("/user/register", {
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone,
        ZIP: form.zip,
      });
    } catch (error) {
      setIsSubmitting(false);
      setServerError(
        getErrorMessage(error, "We couldn't create your account. Please try again.")
      );
      return;
    }

    // Sign in straight away. The old code also wrote a session without a token,
    // which broke the basket whenever this auto sign-in failed.
    const result = await dispatch(
      loginUser({ email: form.email.trim(), password: form.password })
    );
    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: `Welcome to AuraHaus, ${form.username.trim()}!`,
        description: "Your account is ready.",
        status: "success",
      });
      onSuccess?.();
    } else {
      toast({
        title: "Account created",
        description: "Please sign in to continue.",
        status: "info",
      });
      onNeedsLogin?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack spacing={3.5}>
        {serverError && (
          <Alert status="error" borderRadius="md" fontSize="sm">
            <AlertIcon />
            {serverError}
          </Alert>
        )}

        <FormControl isRequired isInvalid={Boolean(errors.username)}>
          <FormLabel fontSize="sm">Name</FormLabel>
          <Input
            name="username"
            autoComplete="name"
            value={form.username}
            onChange={handleChange}
            autoFocus
          />
          <FormErrorMessage>{errors.username}</FormErrorMessage>
        </FormControl>

        <FormControl isRequired isInvalid={Boolean(errors.email)}>
          <FormLabel fontSize="sm">Email address</FormLabel>
          <Input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
          />
          <FormErrorMessage>{errors.email}</FormErrorMessage>
        </FormControl>

        <SimpleGrid columns={[1, 2]} spacing={3}>
          <FormControl isRequired isInvalid={Boolean(errors.password)}>
            <FormLabel fontSize="sm">Password</FormLabel>
            <PasswordInput
              name="password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
            />
            <FormErrorMessage>{errors.password}</FormErrorMessage>
          </FormControl>

          <FormControl isRequired isInvalid={Boolean(errors.confirmPassword)}>
            <FormLabel fontSize="sm">Confirm password</FormLabel>
            <PasswordInput
              name="confirmPassword"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <FormErrorMessage>{errors.confirmPassword}</FormErrorMessage>
          </FormControl>
        </SimpleGrid>

        <SimpleGrid columns={[1, 2]} spacing={3}>
          <FormControl isRequired isInvalid={Boolean(errors.phone)}>
            <FormLabel fontSize="sm">Phone number</FormLabel>
            <Input
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
            />
            <FormErrorMessage>{errors.phone}</FormErrorMessage>
          </FormControl>

          <FormControl isRequired isInvalid={Boolean(errors.zip)}>
            <FormLabel fontSize="sm">ZIP / PIN code</FormLabel>
            <Input
              name="zip"
              inputMode="numeric"
              autoComplete="postal-code"
              value={form.zip}
              onChange={handleChange}
            />
            <FormErrorMessage>{errors.zip}</FormErrorMessage>
          </FormControl>
        </SimpleGrid>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          mt={1}
          isLoading={isSubmitting}
          loadingText="Creating account"
        >
          Join Now
        </Button>
      </Stack>
    </form>
  );
};

export default SignupForm;
