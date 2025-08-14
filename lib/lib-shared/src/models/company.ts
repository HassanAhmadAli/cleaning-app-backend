import mongoose from "mongoose";
export const companyMongooseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  catchPhrase: { type: String, required: true },
  bs: { type: String, required: true },
});
export * from "./company.zod.js"