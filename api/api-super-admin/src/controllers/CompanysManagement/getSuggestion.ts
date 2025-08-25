import {type Response } from "express";
import { type AuthRequest } from "@/middleware/auth.middleware.js";
import { paginate } from "@/utils/paginate.js";
import { SuggestionModel} from '@spark/lib-shared';


 export const getSuggestion =  async (req: AuthRequest,res: Response) => {

 const page = parseInt(req.query.page as string) ||1;
 const limit =parseInt(req.query.limit as string) ||10;
    

    const suggestion = await paginate({
        model:SuggestionModel,
        page,
        limit,
        populate:'suggestId',
        selPopulate:'name catchPhrase commercialRegister Region'

    }) ;
    res.status(200).json({
      state: "success",
      message: "fetch Suggestions successfully",
      Suggestions:suggestion
    });
  }