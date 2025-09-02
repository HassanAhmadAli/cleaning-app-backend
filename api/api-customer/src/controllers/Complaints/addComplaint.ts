import { type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.js";
import { complaintsCustomerModel, AppError, CompanyModel, CustomerModel, ComplaintsCustomerInputSchema, ObjectIDSchema, FileSchema } from "@spark/lib-shared";


export const ComplaintsParser = ComplaintsCustomerInputSchema.pick({
  title:true,
  description:true,
  companyId:true
  
})

export const changePassword = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const id = ObjectIDSchema.parse(req.id);
  const data = ComplaintsParser.parse(req.body);
  const isExist = await CustomerModel.findById(id);
  if (isExist == undefined) {
    return next(new AppError("Customer is not found ", 404));
  }
  const company = await CompanyModel.findById(data.companyId);
  if(company == undefined){
        return next(new AppError("Company is not found ", 404));
  }
  if(req.file != undefined){
       FileSchema.parse(req.file);
  }
  const complaint = new complaintsCustomerModel({
    title:data.title,
    description:data.description,
    company:data.companyId,
    image:req.file?.fieldname,
    customerId:id
  })
  const details = await complaint.save()

  res.status(201).json({
    state: "Success",
    message: "added complaint successfully",
    complaint:details
  });
}