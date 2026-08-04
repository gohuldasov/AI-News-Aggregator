export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export type AuthResponse = AuthTokens;

export interface User {
  id: number;
  username: string;
  email: string;
}