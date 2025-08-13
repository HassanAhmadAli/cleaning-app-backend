import { type Request, type Response, type NextFunction } from "express";


  export const logout =  async (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({
      state: "Success",
      message: "Logged in successfully",
    });
  }