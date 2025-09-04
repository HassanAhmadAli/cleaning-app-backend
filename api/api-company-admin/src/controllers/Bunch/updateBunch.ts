import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, BunchModel,BunchInputSchema,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


//zod schema
const updateBunchSchema = BunchInputSchema.pick({
  title:true,
  description:true,
  price:true
}).partial()
export const updateBunch = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.params.id);
  const data = updateBunchSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(req.id);
  const bunch = await BunchModel.findById(id)
  if(!bunch){
      return next(new AppError("Bunch not found", 404));
  }
  if(!bunch.companyId.equals(admin?.companyId)){
    return next(new AppError("You can not modify a bunch that is not in your company", 403));
  }
  const check = await BunchModel.findOne({title:data.title,companyId:admin?.companyId})
    if(check){
      return next(new AppError("Bunch already exists", 409));
  }


await BunchModel.findByIdAndUpdate(id,data,{new:true})

  res.status(200).json({
    state: "Success",
    message:"Updated Bunch successfully",

  });
}