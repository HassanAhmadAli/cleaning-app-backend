import mongoose from "mongoose"
import {
    CloneSchemaFields
} from "../lib/mongoose.js"
import {
    UserMongooseSchema,
    UserMongooseSchemaObject,
    type UserDocFunctions
} from "./user.js"
import { ModelNames } from "../utils/constants.js";

export const CustomerMongooseSchema = new mongoose.Schema(
    {
        ...(UserMongooseSchema.obj as typeof UserMongooseSchemaObject),
        status: {
            type: mongoose.SchemaTypes.String,
            default: "active",
            enum: ["active", "blocked"],
        },
        image: { type: mongoose.SchemaTypes.String, required: false },
        passwordResetVerified:{ type: mongoose.SchemaTypes.Boolean, required: false },
        PendingEmail: { type: mongoose.SchemaTypes.String, required: false, unique: true },
    } as const,
    {
        timestamps: true
    } as const
);
CloneSchemaFields(CustomerMongooseSchema, UserMongooseSchema);
export type CustomerDocFunctions = UserDocFunctions & {
    // add Function Declarations here
}
export type CustomerDoc = mongoose.HydratedDocument<mongoose.InferSchemaType<typeof CustomerMongooseSchema>> & CustomerDocFunctions;
export const CustomerModel = mongoose.model<CustomerDoc>(ModelNames.Customer, CustomerMongooseSchema);
export * from "./customer.zod.js";
