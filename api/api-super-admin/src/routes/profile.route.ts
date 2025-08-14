import express from "express";
import { changePassword } from "@/controllers/Profile/changePassword.js"
import { updateProfile } from "@/controllers/Profile/updateProfile.js"
import { DeletImage } from "@/controllers/Profile/deleteImage.js"
import { uploadImage } from "@/controllers/Profile/uploadImage.js"
import { getMyProfile } from "@/controllers/Profile/getProfile.js"
import upload from "@/utils/multer.js";
import auth from "@/middleware/auth.middleware.js";

const router = express.Router();

router.get("/getMyProfile", auth, getMyProfile);

router.put("/updateProfile", auth, upload.single("image"), updateProfile);
router.put("/changePassword", auth, changePassword);
router.put("/uploadImage", auth, upload.single("image"), uploadImage);
router.put("/DeleteImage", auth, DeletImage);


export { router as Profilrouter }