import express from "express";
import { login } from "@/controllers/Auth/login.js";
import { logout } from "@/controllers/Auth/logout.js";
// import auth from "@/middleware/admin/authAdmin.js";

const router = express.Router();

router.post("/login", login);
router.get("/logout", logout);