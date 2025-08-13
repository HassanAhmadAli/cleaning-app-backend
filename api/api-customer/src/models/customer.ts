import mongoose from "mongoose"
import { UserMongooseSchema, UserMongooseSchemaObject, type UserDocFunctions } from "@spark/lib-shared"
import { CustomerCollectionName } from "@spark/lib-shared"

export const CustomerMongooseSchema = new mongoose.Schema(
    {
        ...(UserMongooseSchema.obj as typeof UserMongooseSchemaObject)
        // add more here
    } as const,
    {
    }
)
export interface CustomerDocFunctions extends UserDocFunctions {
    // add Function Declarations here
}
export type CustomerDoc = CustomerDocFunctions & mongoose.InferSchemaType<typeof CustomerMongooseSchema>
export const CustomerModel = mongoose.model<CustomerDoc>(CustomerCollectionName, CustomerMongooseSchema)
