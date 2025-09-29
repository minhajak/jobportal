import express from "express";
import {
  requestOTP,
  signIn,
  signUp,
  verifyOTP,
} from "../controllers/auth.controller";
import { googleLogin } from "../controllers/oauth.controller";

const router = express.Router();

router.get("/google", googleLogin);

// Login a user
router.post("/sign-in", signIn);

// Register a user
router.post("/sign-up", signUp);

// Send OTP for email verification
router.post("/request-otp", requestOTP);

// Verify email verification OTP
router.post("/verify-otp", verifyOTP);

export default router;
