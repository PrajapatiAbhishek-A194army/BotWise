
import {
  requestPasswordReset,
  verifyPasswordResetOtp,
  resetUserPassword,
  resendPasswordResetOtp,
} from "./password-reset.service.js";

// Requests an OTP for password reset.
export const forgotPasswordController = async (req, res, next) => {
  try {
    const result = await requestPasswordReset(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// Verifies the OTP and returns a temporary reset token.
export const verifyResetOtpController = async (req, res, next) => {
  try {
    const result = await verifyPasswordResetOtp(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// Changes the user's password using the reset token.
export const resetPasswordController = async (req, res, next) => {
  try {
    const result = await resetUserPassword(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// Resends the password-reset OTP.
export const resendResetOtpController = async (req, res, next) => {
  try {
    const result = await resendPasswordResetOtp(req.body);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};
