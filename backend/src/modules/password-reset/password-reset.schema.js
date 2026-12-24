
import { z } from "zod";

// Validates the email used to request a password reset.
export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .toLowerCase(),
});

// Validates the email and 6-digit OTP entered by the user.
export const verifyResetOtpSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .toLowerCase(),

  otp: z
    .string()
    .regex(/^\d{6}$/, "OTP must contain exactly 6 digits."),
});

// Validates the temporary reset token and new password.
export const resetPasswordSchema = z.object({
  resetToken: z
    .string()
    .min(1, "Reset token is required."),

  newPassword: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password must not exceed 72 bytes."
    ),
});

// Validates the email used to request another OTP.
export const resendResetOtpSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .toLowerCase(),
});
