import express from "express";
import { changePassword } from "@/controllers/Profile/changePassword.js"
import { updateProfile } from "@/controllers/Profile/updateProfile.js"
import { DeletImage } from "@/controllers/Profile/deleteImage.js"
import { getMyProfile } from "@/controllers/Profile/getProfile.js"


//middleware
import auth from "@/middleware/auth.js";
import { upload } from "@spark/lib-shared";

const router = express.Router();

//routes

router.get("/getMyProfile", auth, getMyProfile);

router.put("/updateProfile", auth, upload.single("image"), updateProfile);
router.put("/changePassword", auth, changePassword);
router.put("/DeleteImage", auth, DeletImage);

export { router as Profilrouter }