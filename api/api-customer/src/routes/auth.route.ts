import express from "express";

import { signup } from "@/controllers/Auth/signup.js"
import { confirmEmail } from "@/controllers/Auth/confirmEmail.js"
import { login } from "@/controllers/Auth/login.js"
import { logout } from "@/controllers/Auth/logout.js"
import { forgetPassword } from "@/controllers/Auth/forgetPassword.js"
import { verifyPassResetCode } from "@/controllers/Auth/verifyPassResetCode.js"
import { resetPassword } from "@/controllers/Auth/resetPassword.js"


//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/login", login);
router.post("/signup",signup);
router.post("/confirmEmail",confirmEmail);
router.post("/forgetPassword", forgetPassword);
router.post("/verifyPassResetCode", verifyPassResetCode);
router.put("/resetPassword",resetPassword);

router.get("/logout", auth, logout);

export { router as Authrouter }