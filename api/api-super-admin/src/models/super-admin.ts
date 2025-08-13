import { AdminMongooseSchemaObject, AdminMongooseSchema } from "@spark/lib-admin"
import type { AdminDocFunctions } from "@spark/lib-admin"
import mongoose from "mongoose";
import { CloneSchemaFields, SuperAdminCollectionName } from "@spark/lib-shared";

export const SuperAdminMongooseSchema = new mongoose.Schema(
    {
        ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
        // add more here
    } as const,
    {
        timestamps: true
    } as const
);
CloneSchemaFields(SuperAdminMongooseSchema, AdminMongooseSchema);

export interface SuperAdminDocFunctions extends AdminDocFunctions {
    // add function declarations here
};
export type SuperAdminDoc = mongoose.InferSchemaType<typeof SuperAdminMongooseSchema> & AdminDocFunctions;
export const SuperAdminModel = mongoose.model<SuperAdminDoc>(SuperAdminCollectionName, SuperAdminMongooseSchema);
const x = new SuperAdminModel();
