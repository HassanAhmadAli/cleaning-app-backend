import { pino } from "pino";
import { env } from "./env.js"
export const logger = pino(
  {
    level: env.PINO_LOG_LEVEL || "trace",
    redact: {
      paths: ["email", "password", "jwt"],
      remove: true,
    },
  },
  pino.transport({
    targets: [
      {
        target: "pino-pretty",
        level: env.PINO_LOG_LEVEL || "trace",
      },
      {
        target: "pino/file",
        level: "warn",
        options: { destination: env.LOG_FILE },
      },
    ],
  })
);
