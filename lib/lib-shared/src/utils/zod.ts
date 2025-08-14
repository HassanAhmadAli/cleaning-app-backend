import mongoose from "mongoose";
import { z } from "zod/v4";
import { AppError } from "./errors.js";

const objectIdInstanceSchema = z.instanceof(mongoose.Types.ObjectId, {
  message: "Expected a valid Mongoose ObjectId instance",
});
const objectIdStringSchema = z.string().transform((_id) => {
  try {
    return new mongoose.Types.ObjectId(_id);
  } catch (error) {
    throw new AppError("Invalid Object ID", 400);
  }
});
export const ObjectIDSchema = objectIdInstanceSchema.or(objectIdStringSchema)
export const PasswordString = z.string().min(8);