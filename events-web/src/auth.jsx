import { createContext, useContext, useState } from "react";
import * as api from "./services/api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("userName");
    return token ? { token, name } : null;
  });

  async function login(email, password) {
    const res = await api.login(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("userName", res.name);
    setUser({ token: res.token, name: res.name });
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    setUser(null);
  }

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
