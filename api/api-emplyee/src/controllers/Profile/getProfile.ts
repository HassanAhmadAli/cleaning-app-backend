import { type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { EmployeeModel, ObjectIDSchema, } from "@spark/lib-shared"

export const getMyProfile = async (req: AuthRequest, res: Response) => {
  const id = ObjectIDSchema.parse(req.id);
  const myprofile = await EmployeeModel.findById(id).select(['name', 'email', 'image', 'createdAt', 'statusAccount', 'statusWork']).populate('companyId', 'name catchPhrase');

  res.status(200).json({
    state: "Success",
    message: "Your account information has been successfully brought in",
    data: myprofile,
  });
}