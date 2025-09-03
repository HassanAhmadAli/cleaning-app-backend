import express from "express";

import { createRefreshToken } from "@/controllers/RefreshToken/createRefreshToken.js"

import {auth} from "@/middleware/auth.js";

const router = express.Router();

router.get("/createRefreshToken",auth,createRefreshToken);



export { router as RefreshTokenrouter }