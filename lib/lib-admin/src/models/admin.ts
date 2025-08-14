import mongoose from "mongoose"
import { CloneSchemaFields, UserMongooseSchema, UserMongooseSchemaObject, type UserDocFunctions } from "@spark/lib-shared"

export const AdminMongooseSchemaObject = {
  ...(UserMongooseSchema.obj as typeof UserMongooseSchemaObject)
  // add more here
} as const

export const AdminMongooseSchema = new mongoose.Schema(
  AdminMongooseSchemaObject,
  {
    timestamps: true
  } as const
)
CloneSchemaFields(AdminMongooseSchema, UserMongooseSchema);

export interface AdminDocFunctions extends UserDocFunctions {
  // add Function Declarations here
   
  
}

export * from "./admin.zod.js"