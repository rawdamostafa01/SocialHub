import axios from "axios";

export const TOKEN_KEY = "token";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ?? "https://route-posts.routemisr.com",
});

// Add the token to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.token = token;
  }
  return config;
});

// The AuthProvider registers a function here that logs the user out.
let onUnauthorized = null;
export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

// If the server says the token is invalid/expired (401), log out.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const hadToken = Boolean(localStorage.getItem(TOKEN_KEY));
    if (error.response?.status === 401 && hadToken && onUnauthorized) {
      onUnauthorized();
    }
    return Promise.reject(error);
  },
);

export default api;
