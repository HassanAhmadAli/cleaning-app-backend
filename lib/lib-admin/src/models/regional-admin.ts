import { type AdminDocFunctions, AdminMongooseSchemaObject, AdminMongooseSchema } from "./admin.js"

import mongoose from "mongoose";
import { CloneSchemaFields, ModelNames } from "@spark/lib-shared"

export const RegionalAdminMongooseSchema = new mongoose.Schema(
    {
        ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
        // add more here
    } as const,
    {
        timestamps: true
    } as const
);
CloneSchemaFields(RegionalAdminMongooseSchema, AdminMongooseSchema);
export type RegionalAdminDocFunctions = AdminDocFunctions & {
    // add function declarations here
};
export type RegionalAdminDoc = mongoose.InferSchemaType<typeof RegionalAdminMongooseSchema> & AdminDocFunctions;
export const RegionalAdminModel = mongoose.model<RegionalAdminDoc>(ModelNames.RegionalAdmin, RegionalAdminMongooseSchema);
