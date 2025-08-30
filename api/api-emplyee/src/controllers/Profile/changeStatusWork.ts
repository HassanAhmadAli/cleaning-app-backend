import { type NextFunction, type Response } from "express";
import type { AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4"
import { EmployeeModel, ObjectIDSchema } from "@spark/lib-shared"

export const RequestBodyParser = z.object({
  status: z.enum(["Available", "Busy", "Unavailable"])
});

export const changeStatusWork = async (req: AuthRequest, res: Response, _next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = RequestBodyParser.parse(req.body);

  const edit = await EmployeeModel.findByIdAndUpdate(id, { statusWork: data.status }, { new: true })

  res.status(200).json({
    state: "success",
    message: "The Employee has been successfully status changed ",
    status: edit?.statusWork
  });
}