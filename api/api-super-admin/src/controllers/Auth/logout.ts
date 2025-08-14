import { type Request, type Response} from "express";

export const logout = async (req: Request, res: Response) => {

  res.status(200).json({
    state: "Success",
    message: "Logged in successfully",
  });
}