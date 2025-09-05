import mongoose from "mongoose";
import { z } from "zod/v4";
import { AppError } from "./errors.js";
import { NumberFromStringSchema } from "./zod-frontend.js";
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
const ObjectIdObjectSchema = z.object({ $oid: z.string() }).transform((arg) => {
  if (typeof arg === "object") {
    if ("$oid" in arg) {
      return objectIdStringSchema.parse(arg.$oid)
    }
  }
  throw new Error("Invalid ObjectId");
});

export const ObjectIDSchema = objectIdInstanceSchema.or(objectIdStringSchema)
  .or(ObjectIdObjectSchema)

export const PositiveNumberSchema = NumberFromStringSchema.clone().transform(arg => {
  if (arg < 0) {
    throw new Error("the Number must be positive");
  }
  return arg;
}).or(z.number().positive())
export const PasswordString = z.string().min(8);
export * from "./zod-frontend.js";