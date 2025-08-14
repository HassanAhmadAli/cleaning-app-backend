import { AdminMongooseSchemaObject, AdminMongooseSchema } from "@spark/lib-admin"
import type { AdminDocFunctions } from "@spark/lib-admin"
import mongoose from "mongoose";

import { env} from "@spark/lib-shared";
import jsonwebtoken from "jsonwebtoken";
import _ from "lodash";

import { CloneSchemaFields, ModelNames } from "@spark/lib-shared";


export const SuperAdminMongooseSchema = new mongoose.Schema(
    {
        ...(AdminMongooseSchema.obj as typeof AdminMongooseSchemaObject),
        // add more here
        image: { type: mongoose.SchemaTypes.String, default: null },
        passwordResetVerified: { type: mongoose.SchemaTypes.Boolean, required: false }

          
    } as const,
    {
        timestamps: true
    } as const
);
CloneSchemaFields(SuperAdminMongooseSchema, AdminMongooseSchema);

export interface SuperAdminDocFunctions extends AdminDocFunctions {
    // add function declarations here
     getJsonWebToken: () => string;
};
SuperAdminMongooseSchema.methods.getJsonWebToken = function (): string {
 
  const token = jsonwebtoken.sign(_.pick((this), "_id"), env.jwtPrivateKey);
  return token;
};
export type SuperAdminDoc = mongoose.InferSchemaType<typeof SuperAdminMongooseSchema> & AdminDocFunctions;

export const SuperAdminModel = mongoose.model<SuperAdminDoc>(ModelNames.SuperAdmin, SuperAdminMongooseSchema);

export * from "./super-admin.zod.js"
export * from "./file-schema.js"

