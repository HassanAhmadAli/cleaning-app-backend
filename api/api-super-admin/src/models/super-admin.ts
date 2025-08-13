import mongoose from "mongoose";
import _ from "lodash";
import { hash, verify } from "@/lib/argon.js";

export const SuperAdminSchema = new mongoose.Schema(
  {
  },
  { timestamps: true }
);

export const SuperAdminModel = mongoose.model(
  "SuperAdmin",
  SuperAdminSchema
);

export async function hashPassword(password: string): Promise<string> {
  const hashedPassword = await hash(password);
  return hashedPassword;
}
export async function comparePasswordWithHash(
  password: string,
  hashedPassword: string
) {
  return await verify(password, hashedPassword);
}