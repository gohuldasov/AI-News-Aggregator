import api from "../api/axios";

import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "../types/auth";

export const login = async (
  data: LoginRequest
): Promise<AuthResponse> => {
  const response = await api.post("/token/", data);
  return response.data;
};

export const register = async (
  data: RegisterRequest
) => {
  const response = await api.post("/auth/register/", data);
  return response.data;
};