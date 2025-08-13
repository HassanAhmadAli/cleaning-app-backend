import mongoose from "mongoose";
import { z, ZodError, prettifyError } from "zod/v4";
import { AppError } from "@/../../lib/lib-shared/src/utils/errors.js";
z.config(z.locales.en());
const website = z
  .string()
  .regex(
    /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/,
    "invalid Url"
  ).clone;
const numberFromString = z.string().transform((arg) => {
  const res = Number.parseInt(arg);
  if (Number.isNaN(res)) throw new Error("expected a number");
  return res;
}).clone;
const objectID = z.string().transform((_id) => {
  try {
    return new mongoose.Types.ObjectId(_id);
  } catch (error: unknown) {
    throw new AppError("Invalid Object ID", 400);
  }
}).clone;

const customZod = {
  website,
  Website: website(),
  numberFromString,
  NumberFromString: numberFromString(),
  objectID,
  ObjectID: objectID(),
};

export { ZodError, prettifyError, customZod, z };
