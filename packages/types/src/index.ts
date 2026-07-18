/** Shared domain types & DTOs used across API, web, desktop, and mobile. */

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export type UserRole = "admin" | "member" | "viewer";

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

/** Standard envelope returned by every API endpoint. */
export interface ApiResponse<T> {
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
  };
}

export interface ApiError {
  statusCode: number;
  message: string;
  code?: string;
}
