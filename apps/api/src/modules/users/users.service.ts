import type { User } from "@company/types";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
  // Replace with a TypeORM repository once the database is wired up.
  private readonly users: User[] = [
    {
      id: "1",
      email: "admin@company.com",
      name: "Admin",
      role: "admin",
      createdAt: new Date(0).toISOString(),
    },
  ];

  findAll(): User[] {
    return this.users;
  }

  findById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }
}
