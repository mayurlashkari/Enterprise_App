import pino, { type Logger } from "pino";

/** Unified logger. Pretty in dev, JSON in production. */
export function createLogger(name: string, level = "info"): Logger {
  return pino({
    name,
    level: process.env.LOG_LEVEL ?? level,
    ...(process.env.NODE_ENV !== "production"
      ? { transport: { target: "pino-pretty", options: { colorize: true } } }
      : {}),
  });
}

export type { Logger };
