import type { ApiResponse, User } from "@company/types";
import { Controller, Get, NotFoundException, Param } from "@nestjs/common";

import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  findAll(): ApiResponse<User[]> {
    return { data: this.users.findAll() };
  }

  @Get(":id")
  findOne(@Param("id") id: string): ApiResponse<User> {
    const user = this.users.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return { data: user };
  }
}
