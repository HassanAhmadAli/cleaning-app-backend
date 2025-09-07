import { z, prettifyError } from "zod/v4";
import path from "node:path";
import { fileURLToPath } from "url";
import * as uuid from "uuid";
import process from "node:process";
import { config } from "dotenv";
let __dirname = globalThis.__dirname;
if (globalThis.__dirname == undefined) {
  const __filename = fileURLToPath(import.meta.url);
  __dirname = path.dirname(__filename);
}
export const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["production", "development", "test"])
      .default("production"),
    MONGODB_URI: z
      .string()
      .default("mongodb://localhost:27017")
      .transform((arg) => {
        if (process.env.NODE_ENV === "production") return arg;
        return "mongodb://localhost:27017";
      }),
    DB_NAME: z
      .string()
      .default("CFY")
      .transform((DB_NAME: string) => {
        if (process.env.NODE_ENV === "test") DB_NAME = `${DB_NAME}-${uuid.v1()}`;
        return DB_NAME;
      }),
    jwtPrivateKey: z
      .string()
      .default(
        "SECRET=_______THIS_SHOULD_NEVER_BE_NULL_IN_REAL_APPLICATION_UNDER_ANY_CIRCUMSTANCE__________"
      ),
    PORT: z
      .string()
      .default("3005")
      .transform((port) => {
        if (process.env.NODE_ENV === "test") return 0;
        return port;
      }),

    email: z.email().default("hassan.ali.36900@yandex.com"),
    emailpassword: z.string().default("rudkuhjerwkmlzzk"),
    SERVER_PUBLIC_DIRECTORY: z
      .string()
      .optional()
      .transform((arg) => {
        if (arg == undefined) return path.resolve(__dirname, "../../public");
        return arg;
      }),
      SERVER_IMAGE_DIRECTORY: z
      .string()
      .optional()
      .transform((arg) => {
        if (arg == undefined) return path.resolve(__dirname, "../../../..");
        return arg;
      }),
    LOG_FILE: z
      .string()
      .optional()
      .transform((arg) => {
        if (arg == undefined) return path.resolve(__dirname, "../../log.txt");
        return arg;
      }),
    PINO_LOG_LEVEL: z
      .enum(["fatal", "error", "warn", "info", "debug", "trace"])
      .optional()
      .transform((arg) => {
        if (arg != undefined) return arg;
        switch (process.env.NODE_ENV) {
          case "development":
            return "trace";
          case "production":
            return "trace";
          case "test":
            return "trace";
        }
      }),
  })
  .loose();

export let env: z.infer<typeof envSchema>;
export const setEnv = () => {
  config({ quiet: true })
  const { success, error, data } = envSchema.safeParse(process.env);
  if (!success || data == undefined) {
    throw new Error(`Invalid environment variables:\n${prettifyError(error)}`);
  }
  env = data!;
  (process.env as any) = env;
  return data;
}
setEnv();