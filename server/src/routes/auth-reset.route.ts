import express from 'express';
import {
    resetPassword,
    finalizeEmailChange,
    finalizePhoneChange,
    sendResetPasswordOTP,
    verifyResetPasswordOTP,
} from '../controllers/reset-auth.controller';

import {
    requestOTP,
    verifyOTP,
} from '../controllers/auth.controller';

const router = express.Router();

// Shared OTP routes
router.post("/request-otp", requestOTP);
router.post("/verify-otp", verifyOTP);

router.post("/request-password-otp", sendResetPasswordOTP);
router.post("/verify-password-otp", verifyResetPasswordOTP);

// Reset password
router.put("/reset-password", resetPassword);

// Email change
router.put('/finalize-email-change', finalizeEmailChange);

// Phone change
router.put('/finalize-phone-change', finalizePhoneChange);

export default router;