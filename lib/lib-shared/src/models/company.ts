import mongoose from "mongoose";
import { ModelNames } from "../utils/constants.js";
export const companyMongooseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  catchPhrase: { type: String, required: false },
  bs: { type: String, required: true },
  category: { type: String, required: true },
  Region: { type: mongoose.SchemaTypes.ObjectId, ref: 'Region', required: true }
});
export type CompanyDoc = mongoose.HydratedDocument<mongoose.InferSchemaType<typeof companyMongooseSchema>>;
export const CompanyModel = mongoose.model<CompanyDoc>(ModelNames.Company, companyMongooseSchema)
export * from "./company.zod.js"