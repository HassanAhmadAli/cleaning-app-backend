import { AdminMongooseSchemaObject, AdminMongooseSchema } from "@spark/lib-admin"
import type { AdminDocFunctions } from "@spark/lib-admin"
import mongoose from "mongoose";
import { CloneSchemaFields, ModelNames } from "@spark/lib-shared"

export const RegionalAdminMongooseSchema = new mongoose.Schema(
    {
      ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
      status: {
        type: mongoose.SchemaTypes.String,
        default: "active",
        enum: ["active", "blocked"]
      },
      image: { type: mongoose.SchemaTypes.String, default: null },
      passwordResetVerified: { type: mongoose.SchemaTypes.Boolean, required: false },
      Region: { type: mongoose.SchemaTypes.ObjectId, ref: 'Region', required: true }
    } as const,
    {
        timestamps: true
    } as const
);
CloneSchemaFields(RegionalAdminMongooseSchema, AdminMongooseSchema);
export interface RegionalAdminDocFunctions extends AdminDocFunctions {
    // add function declarations here
};
export type RegionalAdminDoc = mongoose.InferSchemaType<typeof RegionalAdminMongooseSchema> & AdminDocFunctions;
export const RegionalAdminModel = mongoose.model<RegionalAdminDoc>(ModelNames.RegionalAdmin, RegionalAdminMongooseSchema);

export * from "./regional-admin.zod.js"