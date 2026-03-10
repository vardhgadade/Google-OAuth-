
import { Router } from "express";
import { login,signup,userProfile,googleAuth,googleCallback } from "./Controllers.js";

export const router=Router()

// Google OAuth login - exchanges authorization code for JWT
router.post("/login",googleAuth)

router.get("/callback",googleCallback)

router.post("/signup",signup)

router.get("/user-profile",userProfile)

