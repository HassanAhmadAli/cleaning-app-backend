import { type Request, type Response, type NextFunction } from "express";
import { z } from "zod/v4";
import {
  SuperAdminModel
} from "@/models/super-admin.js";
import { AppError} from "@spark/lib-shared"
  
 //zod schema
  const verifyPassResetCodeSchema = z.object({
  resetCode: z.number().refine((val)=>val.toString().length >=6,{
    message:"The resetCode must contain at least 6 digits"
  })
});


  export const verifyPassResetCode = async (req: Request, res: Response,next:NextFunction) => {
    const data = verifyPassResetCodeSchema.parse(req.body);

  
     const admin = await SuperAdminModel.findOne({
      'verificationPin.pin': data.resetCode,
      'verificationPin.expiresAt': { $gt: Date.now() },
     });

     if (!admin) {
        return next(new AppError("Reset code invalid or expired", 400));   
      }
      await admin.updateOne({passwordResetVerified:true})
    const token = admin.getJsonWebToken();
  
     res.status(200).json({
       status: 'Success',
       message:"Correct resetCode ",
       token:token
      });
   }