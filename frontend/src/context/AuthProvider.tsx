import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";

import { getCurrentUser } from "../services/authService";

import type { AuthTokens, User } from "../types/auth";

interface AuthContextType {
  tokens: AuthTokens | null;
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (tokens: AuthTokens) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const logout = () => {
    localStorage.removeItem("tokens");
    setTokens(null);
    setUser(null);
    setLoading(false);
  };

  const login = async (newTokens: AuthTokens) => {
    localStorage.setItem("tokens", JSON.stringify(newTokens));
    setTokens(newTokens);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      logout();
    }
  };
  useEffect(() => {
    const initialize = async () => {
      const stored = localStorage.getItem("tokens");

      if (!stored) {
        setLoading(false);
        return;
      }

      const parsed: AuthTokens = JSON.parse(stored);

      setTokens(parsed);

      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        tokens,
        user,
        loading,
        isAuthenticated: !!tokens,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}