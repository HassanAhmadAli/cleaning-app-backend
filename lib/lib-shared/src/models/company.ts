import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";
export const companyMongooseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  catchPhrase: { type: String, required: true },
  commercialRegister: { type: String, required: true, unique: true },
  industrialRegister: { type: String, required: true, unique: true },
  descripttion: { type: String, required: true },
  address: { type: String, required: false },
  openTime: { type: String, required: false },
  closedTime: { type: String, required: false },
  Region: { type: mongoose.SchemaTypes.ObjectId, ref: 'Region', required: true }
});
export type CompanyDoc = mongoose.HydratedDocument<mongoose.InferSchemaType<typeof companyMongooseSchema>>;
export const CompanyModel = mongoose.model<CompanyDoc>(ModelNames.Company, companyMongooseSchema)
export * from "./company.zod.js"