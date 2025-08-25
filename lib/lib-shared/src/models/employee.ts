import mongoose from "mongoose"
import { UserMongooseSchema, UserMongooseSchemaObject, type UserDocFunctions } from "./user.js"
import { CloneSchemaFields, } from "../lib/mongoose.js"
import { ModelNames } from "../utils/constants.js"

export const EmployeeMongooseSchema = new mongoose.Schema(
    {
        ...(UserMongooseSchema.obj as typeof UserMongooseSchemaObject),
         companyId:{
                    type:mongoose.SchemaTypes.ObjectId,
                    ref:ModelNames.Company,
                    required:true
                },
               statusAccount: {
                  type: mongoose.SchemaTypes.String,
                  default: "active",
                   enum: ["active", "blocked"]
             },
               statusWork: {
                  type: mongoose.SchemaTypes.String,
                  default: "Available",
                   enum: ["Available", "Busy","Unavailable"]
             },
              image: { type: mongoose.SchemaTypes.String, required:false },
              passwordResetVerified: { type: mongoose.SchemaTypes.Boolean, required: false },
              PendingEmail: { type: mongoose.SchemaTypes.String, required: false, unique: true },
        
      
    } as const,
    {
        timestamps: true
    } as const
)
CloneSchemaFields(EmployeeMongooseSchema, UserMongooseSchema);

export type EmployeeDocFunctions = UserDocFunctions & {
    // add Function Declarations here
}
export type EmployeeDoc = EmployeeDocFunctions & mongoose.InferSchemaType<typeof EmployeeMongooseSchema>
export const EmployeeModel = mongoose.model<EmployeeDoc>(ModelNames.Emplyee, EmployeeMongooseSchema)
export * from "./employee.zod.js";