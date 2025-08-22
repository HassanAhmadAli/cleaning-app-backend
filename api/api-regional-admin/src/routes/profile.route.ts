import express from "express";
import { changePassword } from "@/controllers/Profile/changePassword.js"
import { updateProfile } from "@/controllers/Profile/updateProfile.js"
import { DeletImage } from "@/controllers/Profile/deleteImage.js"
import { getMyProfile } from "@/controllers/Profile/getProfile.js"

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


export { router as Profilrouter }