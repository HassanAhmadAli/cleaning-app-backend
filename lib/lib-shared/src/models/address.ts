import mongoose from "mongoose";
import { geoMongooseSchema } from "./geo.js";
export const addressMongooseSchema = new mongoose.Schema({
  street: { type: String, required: true },
  suite: { type: String, required: true },
  city: { type: String, required: true },
  zipcode: { type: String, required: true },
  geo: { type: geoMongooseSchema, required: true },
});

export * from "./address.zod.js"