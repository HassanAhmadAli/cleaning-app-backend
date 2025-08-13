import { AdminMongooseSchemaObject, AdminMongooseSchema } from "@spark/lib-admin"
import { CloneSchemaFields, CompanyAdminCollectionName } from "@spark/lib-shared"
import type { AdminDocFunctions } from "@spark/lib-admin"
import mongoose from "mongoose";

export const CompanyAdminMongooseSchema = new mongoose.Schema(
    {
        ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
        // add more here
    } as const,
    { timestamps: true } as const
)
CloneSchemaFields(CompanyAdminMongooseSchema, AdminMongooseSchema)

export interface CompanyAdminDocFunctions extends AdminDocFunctions {
    // add function declarations here
};
export type CompanyAdminDoc = mongoose.InferSchemaType<typeof CompanyAdminMongooseSchema> & AdminDocFunctions;
export const CompanyAdminModel = mongoose.model<CompanyAdminDoc>(CompanyAdminCollectionName, CompanyAdminMongooseSchema);
