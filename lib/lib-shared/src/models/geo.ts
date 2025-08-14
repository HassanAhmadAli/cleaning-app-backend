import mongoose from "mongoose";

export const geoMongooseSchema = new mongoose.Schema({
  lat: { type: String, required: true },
  lng: { type: String, required: true },
} as const);
export * from "./geo.zod.js";