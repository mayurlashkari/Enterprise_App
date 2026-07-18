import { loadEnv } from "@company/config";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

import { UsersModule } from "./modules/users/users.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => {
        const env = loadEnv();
        return {
          type: "postgres",
          url: env.DATABASE_URL,
          autoLoadEntities: true,
          // Auto-create schema in dev; use migrations in production.
          synchronize: env.NODE_ENV !== "production",
          logging: env.NODE_ENV !== "production",
        };
      },
    }),
    UsersModule,
  ],
})
export class AppModule {}
