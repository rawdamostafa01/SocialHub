import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import { TOKEN_KEY, setUnauthorizedHandler } from "../services/api";
import { getMyProfile } from "../services/userService";

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null); // the logged-in user's data

  const login = useCallback((newToken) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  }, []);

  // Reload the user's data (e.g. after changing the photo).
  const refreshUser = useCallback(async () => {
    setUser(await getMyProfile());
  }, []);

  // Let axios call logout() when the server returns 401.
  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  // Whenever we have a token, load who the user is.
  useEffect(() => {
    if (!token) return;
    let ignore = false;
    getMyProfile()
      .then((profile) => {
        if (!ignore) setUser(profile);
      })
      .catch(() => {
        // A 401 is handled by the axios interceptor (logout).
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoggedIn: Boolean(token),
      login,
      logout,
      refreshUser,
    }),
    [token, user, login, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
