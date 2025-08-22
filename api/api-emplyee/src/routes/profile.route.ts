import express from "express";
import { changePassword } from "@/controllers/Profile/changePassword.js"
import { updateProfile } from "@/controllers/Profile/updateProfile.js"
import { DeletImage } from "@/controllers/Profile/deleteImage.js"
import { getMyProfile } from "@/controllers/Profile/getProfile.js"
import { changeStatusWork } from "@/controllers/Profile/changeStatusWork.js"
//utils
 import upload from "@/utils/multer.js";

//middleware
import auth from "@/middleware/auth.middleware.js";

const router = express.Router();

//routes

router.get("/getMyProfile", auth, getMyProfile);

router.put("/updateProfile", auth,upload.single("image"),updateProfile);
router.put("/changePassword",auth,changePassword);
router.put("/DeleteImage",auth,DeletImage);
router.put("/changeStatusWork",auth,changeStatusWork);

export { router as Profilrouter }