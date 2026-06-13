import config from "config";
import apiClient from "./api.client";
import {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from "../types/auth.types";

export const login = (payload: LoginPayload) =>
  apiClient.post<AuthResponse>(config.apiRoutes.login, payload);

export const register = (payload: RegisterPayload) =>
  apiClient.post<AuthResponse>(config.apiRoutes.register, payload);

export const getMe = () => apiClient.get<User>(config.apiRoutes.me);

export const persistAuth = (auth: AuthResponse) => {
  if (typeof window === "undefined") return;

  localStorage.setItem(config.storageKeys.accessToken, auth.accessToken);
  localStorage.setItem(config.storageKeys.user, JSON.stringify(auth.user));
};

export const clearAuth = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(config.storageKeys.accessToken);
  localStorage.removeItem(config.storageKeys.user);
};

export const getStoredUser = (): User | null => {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(config.storageKeys.user);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export const getStoredToken = () => {
  if (typeof window === "undefined") return null;

  return localStorage.getItem(config.storageKeys.accessToken);
};
