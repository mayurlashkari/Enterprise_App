import "reflect-metadata";

import { config } from "dotenv";
import { DataSource } from "typeorm";

import { UserEntity } from "./entities/user.entity";

// Load repo-root .env (two levels up from apps/api) plus any local override.
config({ path: "../../.env" });
config();

/**
 * Standalone DataSource for the TypeORM CLI (migration generate/run/revert).
 * The running app configures its own connection in AppModule.
 */
export default new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL ?? "postgresql://postgres:postgres@localhost:5432/enterprise_app",
  entities: [UserEntity],
  migrations: ["src/database/migrations/*.ts"],
  synchronize: false,
  logging: process.env.NODE_ENV !== "production",
});
