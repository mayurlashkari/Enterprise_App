import type { ApiResponse, User } from "@company/types";
import { createUserSchema, type CreateUserInput } from "@company/validation";
import {
  Body,
  Controller,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  Post,
  UsePipes,
} from "@nestjs/common";

import { ZodValidationPipe } from "../../common/zod-validation.pipe";

import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  async findAll(): Promise<ApiResponse<User[]>> {
    const data = await this.users.findAll();
    return { data, meta: { total: data.length } };
  }

  @Get(":id")
  async findOne(@Param("id") id: string): Promise<ApiResponse<User>> {
    const user = await this.users.findById(id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return { data: user };
  }

  @Post()
  @HttpCode(201)
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async create(@Body() input: CreateUserInput): Promise<ApiResponse<User>> {
    const data = await this.users.create(input);
    return { data };
  }
}
