import { env } from "../utils/env.js";
import { logger } from "../utils/logger.js";
import mongoose from "mongoose";

export const ConnectToMongoDb = async () => {
  logger.info(`MONGODB_URI=${env.MONGODB_URI} , dbName=${env.DB_NAME}`);
  await mongoose.connect(env.MONGODB_URI, { dbName: env.DB_NAME });
  logger.info(`connected to MongoDB`);
};
export const DisconnectFromMongodb = async () => {
  await mongoose.disconnect();
};
export const getOpenedMongodbInstance = () => {
  return mongoose.connection.db;
};

export const CloneSchemaFields = <X extends mongoose.Schema, Y extends mongoose.Schema>(targetSchema: X, sourceSchema: Y) => {
  Object.assign(targetSchema.methods, sourceSchema.methods);
  Object.assign(targetSchema.statics, sourceSchema.statics);
  Object.assign(targetSchema.query, sourceSchema.query);
  Object.assign(targetSchema.virtuals, sourceSchema.virtuals);
}