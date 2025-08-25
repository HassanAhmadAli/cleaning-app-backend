import {type Response, type NextFunction } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { AppError,ObjectIDSchema,SuggestionInputSchema,SuggestionModel} from "@spark/lib-shared"


  
//zod schema
export const ChangeStatus = SuggestionInputSchema.pick({
  status:true
})
  
  export const changeStatusSuggestion=async (req: AuthRequest,res: Response,next: NextFunction) => {     
    const id = ObjectIDSchema.parse(req.params.id);
    const data = ChangeStatus.parse(req.body);
    const change = await SuggestionModel.findByIdAndUpdate(id,{status:data.status},{new:true});
    if(!change){
       return next(new AppError("Suggestion not found", 404));
    }
    
    res.status(200).json({ state: "success",
        message:"The Suggestion has been successfully status changed ",
        data:change?.status
    });
  }