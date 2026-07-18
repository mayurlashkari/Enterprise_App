import type { User, UserRole } from "@company/types";

/** Framework-agnostic business/domain logic shared by every platform. */

const ROLE_RANK: Record<UserRole, number> = {
  viewer: 0,
  member: 1,
  admin: 2,
};

export function canManageUsers(user: Pick<User, "role">): boolean {
  return ROLE_RANK[user.role] >= ROLE_RANK.admin;
}

export function hasAtLeastRole(user: Pick<User, "role">, minimum: UserRole): boolean {
  return ROLE_RANK[user.role] >= ROLE_RANK[minimum];
}

export function displayName(user: Pick<User, "name" | "email">): string {
  return user.name?.trim() || user.email;
}
