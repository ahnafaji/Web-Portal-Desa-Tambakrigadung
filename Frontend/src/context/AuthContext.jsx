import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../services/api.js";
import { getMemoryToken, setMemoryToken } from "../services/adminApi.js";

const LEGACY_KEYS = ["tambakrigadung_admin_auth", "token", "admin_token"];

const AuthContext = createContext(null);

function clearLegacyStorage() {
  for (const key of LEGACY_KEYS) {
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let active = true;
    clearLegacyStorage();

    api
      .getMe(getMemoryToken())
      .then((res) => {
        if (!active) return;
        setUser(res?.user || null);
      })
      .catch(() => {
        if (!active) return;
        setMemoryToken("");
        setUser(null);
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    const handleUnauthorized = () => {
      setMemoryToken("");
      setUser(null);
    };
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      active = false;
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = useCallback((userData, token = "") => {
    clearLegacyStorage();
    setMemoryToken(token);
    setUser(userData || null);
    setCheckingAuth(false);
  }, []);

  const logout = useCallback(async () => {
    const activeToken = getMemoryToken();
    setMemoryToken("");
    setUser(null);
    clearLegacyStorage();
    try {
      await api.logoutAdmin(activeToken);
    } catch {
      // Ignore network errors during logout cleanup
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        checkingAuth,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam AuthProvider");
  return ctx;
}
