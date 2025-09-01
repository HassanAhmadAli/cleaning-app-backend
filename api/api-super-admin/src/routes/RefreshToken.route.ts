import express from "express";

import { createRefreshToken } from "@/controllers/RefreshToken/createRefreshToken.js"

import auth from "@/middleware/auth.middleware.js";

const router = express.Router();

router.get("/createRefreshToken",auth,createRefreshToken);



export { router as RefreshTokenrouter }