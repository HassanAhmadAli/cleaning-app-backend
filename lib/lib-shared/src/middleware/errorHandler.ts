import { type Request, type Response, type NextFunction } from "express";
import { AppError } from "../utils/errors.js";
import { prettifyError, ZodError } from "zod/v4";
import { logger } from "../utils/logger.js";

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) => {
  if (error instanceof ZodError) {
    res.status(400).json({
      status: "fail",
      message: prettifyError(error),
    });
    return;
  }
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      status: error.status,
      message: error.message,
    });
    return;
  }
  logger.error("unhandled Exception", error);
  res.status(500).json({
    status: "error",
    message: error.message || "Something went wrong",
  });
  return;
};
