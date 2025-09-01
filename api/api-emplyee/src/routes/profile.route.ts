import express from "express";
import { changePassword } from "@/controllers/Profile/changePassword.js"
import { updateProfile } from "@/controllers/Profile/updateProfile.js"
import { DeletImage } from "@/controllers/Profile/deleteImage.js"
import { getMyProfile } from "@/controllers/Profile/getProfile.js"
import { changeStatusWork } from "@/controllers/Profile/changeStatusWork.js"
import { updateEmail } from "@/controllers/Profile/updateEmail.js"
import { verifyEmail } from "@/controllers/Profile/verifyEmail.js"
//utils
import { upload } from "@spark/lib-shared";

//middleware
import { auth } from "@/middleware/auth.js";

const router = express.Router();

//routes

router.get("/getMyProfile", auth, getMyProfile);
router.put("/updateProfile", auth, upload.single("image"), updateProfile);
router.put("/changePassword", auth, changePassword);
router.put("/DeleteImage", auth, DeletImage);
router.put("/changeStatusWork", auth, changeStatusWork);
router.put("/change-email/confirm", auth, verifyEmail);
router.post("/change-email/request", auth, updateEmail);

export { router as Profilrouter }