import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { z } from "zod/v4"
import { AppError, ObjectIDSchema, CustomerModel } from "@spark/lib-shared"


//zod schema
export const RequestBodyParser = z.object({
  status: z.enum(["active", "blocked"])
});

export const changeStatusCustomer = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const CustomerId = ObjectIDSchema.parse(req.params.id);
  const data = RequestBodyParser.parse(req.body);
  const change = await CustomerModel.findByIdAndUpdate(CustomerId, { status: data.status }, { new: true });
  if (!change) {
    return next(new AppError("Customer not found", 404));
  }

  res.status(200).json({
    state: "success",
    message: "The Customer has been successfully status changed ",
    status: change?.status
  });
}