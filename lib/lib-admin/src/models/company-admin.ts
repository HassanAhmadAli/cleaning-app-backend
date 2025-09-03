import { AdminMongooseSchemaObject, AdminMongooseSchema } from "./admin.js";
import type { AdminDocFunctions } from "./admin.js";
import { CloneSchemaFields, ModelNames } from "@spark/lib-shared";
import mongoose from "mongoose";

export const CompanyAdminMongooseSchema = new mongoose.Schema(
    {
        ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
        companyId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: ModelNames.Company,
            required: true
        },
        status: {
            type: mongoose.SchemaTypes.String,
            default: "active",
            enum: ["active", "blocked"]
        },
        image: { type: mongoose.SchemaTypes.String, required: false },
        passwordResetVerified: { type: mongoose.SchemaTypes.Boolean, required: false },
        PendingEmail: { type: mongoose.SchemaTypes.String,required:false },        

    } as const,
    { timestamps: true } as const
)
CloneSchemaFields(CompanyAdminMongooseSchema, AdminMongooseSchema)

export type CompanyAdminDocFunctions = AdminDocFunctions & {
    // add function declarations here
};
export type CompanyAdminDoc = mongoose.InferSchemaType<typeof CompanyAdminMongooseSchema> & AdminDocFunctions;
export const CompanyAdminModel = mongoose.model<CompanyAdminDoc>(ModelNames.CompanyAdmin, CompanyAdminMongooseSchema);
