import mongoose from "mongoose";

const RegionSchema = new mongoose.Schema({
    name: { type: mongoose.SchemaTypes.String, requried: true, unique: true }
});
export const RegionModel = mongoose.model('Region', RegionSchema);
export * from "./region.zod.js"