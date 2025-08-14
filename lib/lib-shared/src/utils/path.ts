import path from "path";
import { env } from "./env.js";

export const publicDir = path.join(env.SERVER_PUBLIC_DIRECTORY, "public");
export const adminPublicDir = path.join(publicDir, "admins", "uploads")
export const logFile = path.join(env.SERVER_PUBLIC_DIRECTORY, "log.txt");

export { path };
