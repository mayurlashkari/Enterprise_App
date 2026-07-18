import { loadEnv } from "@company/config";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import helmet from "helmet";

import { AppModule } from "./app.module";

async function bootstrap() {
  const env = loadEnv();
  const app = await NestFactory.create(AppModule);

  app.use(helmet());
  app.setGlobalPrefix(env.API_PREFIX);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors();

  await app.listen(env.API_PORT);
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${env.API_PORT}${env.API_PREFIX}`);
}

void bootstrap();
