import { AdminMongooseSchemaObject, AdminMongooseSchema } from "@spark/lib-admin"
import type { AdminDocFunctions } from "@spark/lib-admin"
import mongoose from "mongoose";
import { CloneSchemaFields, RegionalAdminCollectionName } from "@spark/lib-shared"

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
export interface RegionalAdminDocFunctions extends AdminDocFunctions {
    // add function declarations here
};
export type RegionalAdminDoc = mongoose.InferSchemaType<typeof RegionalAdminMongooseSchema> & AdminDocFunctions;
export const RegionalAdminModel = mongoose.model<RegionalAdminDoc>(RegionalAdminCollectionName, RegionalAdminMongooseSchema);
