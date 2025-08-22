import { type NextFunction, type Request, type Response } from "express";

export const logout = async (_req: Request, res: Response, _next: NextFunction) => {

  res.status(200).json({
    state: "Success",
    message: "Logged in successfully",
  });
}