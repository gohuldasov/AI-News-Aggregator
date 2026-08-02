import { createContext } from "react";
import type { AuthTokens } from "../types/auth";

export interface AuthContextType {
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
}

export const AuthContext = createContext<AuthContextType | null>(null);