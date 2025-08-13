import mongoose from "mongoose"
import { CloneSchemaFields, UserMongooseSchema, UserMongooseSchemaObject, type UserDocFunctions } from "@spark/lib-shared"
import { EmplyeeCollectionName } from "@spark/lib-shared"

export const EmployeeMongooseSchema = new mongoose.Schema(
    {
        ...(UserMongooseSchema.obj as typeof UserMongooseSchemaObject)
        // add more here
    } as const,
    {
        timestamps: true
    } as const
)
CloneSchemaFields(EmployeeMongooseSchema, UserMongooseSchema);

export interface EmployeeDocFunctions extends UserDocFunctions {
    // add Function Declarations here
}
export type EmployeeDoc = EmployeeDocFunctions & mongoose.InferSchemaType<typeof EmployeeMongooseSchema>
export const EmployeeModel = mongoose.model<EmployeeDoc>(EmplyeeCollectionName, EmployeeMongooseSchema)
