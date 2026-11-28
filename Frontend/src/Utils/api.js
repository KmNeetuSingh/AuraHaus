import axios from "axios";

// The signed-in user is kept in localStorage under this key as { isAuth, token, data: username }.
// The shape is unchanged from earlier versions so existing sessions keep working.
const STORAGE_KEY = "user";

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
};

export const saveUser = ({ token, username }) =>
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ isAuth: true, token, data: username })
  );

export const clearUser = () => localStorage.removeItem(STORAGE_KEY);

export const getToken = () => getStoredUser()?.token || null;

// One axios instance for the whole app: base URL plus the auth header when signed in
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Prefer the server's own message ("Wrong password...") over axios's generic one
export const getErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => error?.response?.data?.message || error?.response?.data?.error || fallback;
