import { z } from "zod";

/** Shared zod schemas — reused by API DTOs and client-side forms. */

export const userRoleSchema = z.enum(["admin", "member", "viewer"]);

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1).max(120),
  role: userRoleSchema.default("member"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
