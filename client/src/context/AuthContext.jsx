import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch, loadAuth, saveAuth } from "../api";

// Global auth state (who is signed in + their role) shared by every page.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadAuth);

  const update = (next) => {
    saveAuth(next);
    setAuth(next);
  };

  const signin = async (email, password) => {
    const data = await apiFetch("/auth/signin", { method: "POST", body: { email, password } });
    update({ token: data.token, user: data.user });
    return data.user;
  };

  // Signup creates the account (role is always "user"), then signs in.
  const signup = async ({ name, email, password }) => {
    await apiFetch("/api/users", { method: "POST", body: { name, email, password } });
    return signin(email, password);
  };

  const signout = async () => {
    try {
      await apiFetch("/auth/signout");
    } catch {
      // even if the request fails, clear the local session
    }
    update({ token: null, user: null });
  };

  // apiFetch fires this event when the server says the token is no longer valid.
  useEffect(() => {
    const onExpired = () => update({ token: null, user: null });
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);

  const value = {
    user: auth.user,
    isSignedIn: Boolean(auth.token),
    isAdmin: auth.user?.role === "admin",
    signin,
    signup,
    signout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
