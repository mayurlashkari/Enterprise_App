import type { CreateUserInput } from "@company/validation";
import type { User } from "@company/types";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { UserEntity } from "../../database/entities/user.entity";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly users: Repository<UserEntity>,
  ) {}

  async findAll(): Promise<User[]> {
    const rows = await this.users.find({ order: { createdAt: "ASC" } });
    return rows.map((u) => u.toDto());
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.users.findOne({ where: { id } });
    return user ? user.toDto() : null;
  }

  async create(input: CreateUserInput): Promise<User> {
    const entity = this.users.create(input);
    const saved = await this.users.save(entity);
    return saved.toDto();
  }
}
