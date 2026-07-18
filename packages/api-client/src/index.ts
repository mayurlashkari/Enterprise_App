import type { ApiResponse, AuthTokens, User } from "@company/types";
import axios, { type AxiosInstance } from "axios";

export interface ApiClientOptions {
  baseURL: string;
  getToken?: () => string | null | undefined;
}

/** Typed SDK for the backend API — shared by web, desktop, and mobile. */
export function createApiClient({ baseURL, getToken }: ApiClientOptions) {
  const http: AxiosInstance = axios.create({ baseURL, timeout: 15_000 });

  http.interceptors.request.use((config) => {
    const token = getToken?.();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  return {
    http,
    auth: {
      async login(email: string, password: string): Promise<AuthTokens> {
        const { data } = await http.post<ApiResponse<AuthTokens>>("/auth/login", {
          email,
          password,
        });
        return data.data;
      },
    },
    users: {
      async me(): Promise<User> {
        const { data } = await http.get<ApiResponse<User>>("/users/me");
        return data.data;
      },
      async list(): Promise<User[]> {
        const { data } = await http.get<ApiResponse<User[]>>("/users");
        return data.data;
      },
    },
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
