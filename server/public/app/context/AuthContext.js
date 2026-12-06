import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken, setToken } from "../services/api.js";
import { useToast } from "./ToastContext.js";
const AuthContext = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));
  const toast = useToast();
  useEffect(() => {
    if (!getToken()) return;
    api.get("/auth/me").then((data) => setUser(data.user)).catch(() => setToken(null)).finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    const expire = () => {
      setToken(null);
      setUser(null);
      toast.error("Your session has ended. Please log in again");
    };
    window.addEventListener("session-expired", expire);
    return () => window.removeEventListener("session-expired", expire);
  }, [toast]);
  const startSession = (data) => {
    setToken(data.token);
    setUser(data.user);
    return data.user;
  };
  const login = async (form) => startSession(await api.post("/auth/login", form));
  const register = async (form) => startSession(await api.post("/auth/register", form));
  const logout = async () => {
    await api.post("/auth/logout").catch(() => {
    });
    setToken(null);
    setUser(null);
  };
  return jsx(AuthContext.Provider, { value: { user, setUser, loading, login, register, logout }, children });
}
const useAuth = () => useContext(AuthContext);
export {
  AuthProvider,
  useAuth
};
