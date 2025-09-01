import {type Response} from "express"
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { env } from "@spark/lib-shared";
import jsonwebtoken from "jsonwebtoken"

export const createRefreshToken = async (req: AuthRequest, res: Response) => {
  const id = req.id;

  const RefreshToken = jsonwebtoken.sign({_id:id}, env.jwtPrivateKey);

  res.status(200).json({
    state: "Success",
    message: "Created RefreshToken successfully",
    RefreshToken: RefreshToken,
  })
}