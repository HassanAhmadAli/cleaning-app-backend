import express from "express";
import { 
    login ,
    logout,
    forgetPassword,
    verifyPassResetCode,
    resetPassword
} from "@/controllers/Auth/export.js";

import auth from "@/middleware/auth.middleware.js";



const router = express.Router();

router.post("/login", login);
router.post("/forgetPassword",forgetPassword);
router.post("/verifyPassResetCode",verifyPassResetCode);

router.put("/resetPassword",auth,resetPassword);
router.get("/logout",auth,logout);


export{router as Authrouter}