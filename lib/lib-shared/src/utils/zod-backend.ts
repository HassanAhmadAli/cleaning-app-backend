import mongoose from "mongoose";
import { z } from "zod/v4";
import { AppError } from "./errors.js";
export const ObjectIDSchema = z.string().transform((_id) => {
  try {
    if (typeof _id === "string")
      return new mongoose.Types.ObjectId(_id);
  } catch (error: unknown) {
    throw new AppError("Invalid Object ID", 400);
  }
}).or(z.instanceof(mongoose.Types.ObjectId));
