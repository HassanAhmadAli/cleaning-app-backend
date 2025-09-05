import express from "express";


import { login } from "@/controllers/auth/login.js";
import { logout } from "@/controllers/auth/logout.js";
import { forgetPassword } from "@/controllers/auth/forgetPassword.js";
import { verifyPassResetCode } from "@/controllers/auth/verifyPassResetCode.js";
import { resetPassword } from "@/controllers/auth/resetPassword.js";

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();
//routes
router.post("/login", login);
router.post("/forgetPassword", forgetPassword);
router.post("/verifyPassResetCode", verifyPassResetCode);
router.put("/resetPassword", resetPassword);

router.get("/logout", auth, logout);

export { router as AuthRoute }