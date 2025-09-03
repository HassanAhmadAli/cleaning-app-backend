import { type NextFunction, type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import {  ObjectIDSchema, BunchModel,BunchInputSchema,AppError} from "@spark/lib-shared"
import { CompanyAdminModel} from "@spark/lib-admin"


//zod schema
const addBunchSchema = BunchInputSchema.pick({
  title:true,
  description:true,
  price:true
})
export const addBunch = async (req: AuthRequest, res: Response,next:NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = addBunchSchema.parse(req.body)
  const admin = await CompanyAdminModel.findById(id);
  const bunch = await BunchModel.findOne({title:data.title,companyId:admin?.companyId});
  if(bunch){
      return next(new AppError("Bunch already exists", 409));
  }


  const infoBunch = new BunchModel({
   title:data.title,
   description:data.description,
   price:data.price,
   companyId:admin?.companyId
  })

  await infoBunch.save()

  res.status(201).json({
    state: "Success",
    message:"Added Bunch successfully",

  });
}