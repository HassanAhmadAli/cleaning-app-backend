import fs from "fs";
import { logger } from "./logger.js";

export const deleteFile = (filePath: string) => {
  try {
    fs.unlinkSync(filePath);
    logger.info("file deleted successfully!");
  } catch (error: unknown) {
    logger.error(error)
  }
}