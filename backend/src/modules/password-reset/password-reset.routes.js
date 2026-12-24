
import express from "express";

import {
  forgotPasswordController,
  verifyResetOtpController,
  resetPasswordController,
  resendResetOtpController,
} from "./password-reset.controller.js";

import {
  forgotPasswordSchema,
  verifyResetOtpSchema,
  resetPasswordSchema,
  resendResetOtpSchema,
} from "./password-reset.schema.js";

import validate from "../../middlewares/validate.middleware.js";

const router = express.Router();

// Requests an OTP for password reset.
router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPasswordController
);

// Verifies the submitted OTP.
router.post(
  "/verify-reset-otp",
  validate(verifyResetOtpSchema),
  verifyResetOtpController
);

// Updates the password using the reset token.
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  resetPasswordController
);

// Resends the password-reset OTP.
router.post(
  "/resend-reset-otp",
  validate(resendResetOtpSchema),
  resendResetOtpController
);

export default router;
