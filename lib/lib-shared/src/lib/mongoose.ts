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
