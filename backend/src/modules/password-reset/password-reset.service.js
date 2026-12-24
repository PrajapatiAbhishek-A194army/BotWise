// 1. requestPasswordReset   → User enters email → server makes 6-digit OTP, saves its hash, emails OTP
// 2. resendPasswordResetOtp → (Optional) User asks for a new OTP → allowed after 60s cooldown
// 3. verifyPasswordResetOtp → User enters OTP → server checks OTP → marks it verified → returns resetToken
// 4. resetUserPassword      → User sends resetToken + newPassword → server hashes password, updates DB, burns token

import crypto from "node:crypto";
import bcrypt from "bcryptjs";

import prisma from "../../config/prisma.js";
import { sendEmail } from "../../utils/email/email.service.js";

// Password-reset security settings.
const OTP_EXPIRY_MINUTES = 10;
const OTP_RESEND_COOLDOWN_SECONDS = 60;
const MAX_OTP_ATTEMPTS = 5;
const RESET_TOKEN_EXPIRY_MINUTES = 10;
const BCRYPT_ROUNDS = 12;

const OTP_SECRET = process.env.PASSWORD_RESET_OTP_SECRET;

if (!OTP_SECRET) {
  throw new Error("PASSWORD_RESET_OTP_SECRET is not defined.");
}

const GENERIC_MESSAGE =
  "If an account exists with this email, password-reset instructions will be sent.";

// Creates a secure six-digit OTP.
const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// Creates an HMAC hash so OTPs cannot be checked offline without the secret.
const hashOtp = (otp) => {
  return crypto
    .createHmac("sha256", OTP_SECRET)
    .update(otp)
    .digest("hex");
};

// Compares OTP hashes without ordinary string comparison.
const compareOtp = (otp, storedHash) => {
  const submittedHash = Buffer.from(hashOtp(otp), "hex");
  const savedHash = Buffer.from(storedHash, "hex");

  return (
    submittedHash.length === savedHash.length &&
    crypto.timingSafeEqual(submittedHash, savedHash)
  );
};

// Creates a cryptographically secure reset token.
const generateResetToken = () => {
  return crypto.randomBytes(32).toString("base64url");
};

// Hashes the reset token before storing it.
const hashResetToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// Creates an HTTP error with a status code.
const createError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Sends the OTP to the user's registered email.
const sendOtpEmail = async (email, otp) => {
  await sendEmail({
    to: email,
    subject: "BotWise Password Reset OTP",
    text: `Your BotWise password reset OTP is ${otp}. It expires in 10 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>BotWise Password Reset</h2>
        <p>Use the following OTP to reset your password:</p>
        <h1 style="letter-spacing: 6px;">${otp}</h1>
        <p>This OTP expires in 10 minutes.</p>
        <p>If you did not request a password reset, please ignore this email.</p>
      </div>
    `,
  });
};

// Requests a password reset for an email address.
export const requestPasswordReset = async ({ email }) => {
  const user = await prisma.userAccount.findUnique({
    where: { email },
    select: {
      userAccountId: true,
      email: true,
      status: true,
    },
  });

  // Return the same response when the account does not exist or is inactive.
  if (!user || user.status !== "ACTIVE") {
    return {
      message: GENERIC_MESSAGE,
    };
  }

  const now = new Date();
  const otp = generateOtp();

  // Invalidate previous unused reset requests.
  await prisma.$transaction(async (tx) => {
    await tx.passwordReset.updateMany({
      where: {
        userAccountId: user.userAccountId,
        consumedAt: null,
      },
      data: {
        consumedAt: now,
      },
    });

    await tx.passwordReset.create({
      data: {
        userAccountId: user.userAccountId,
        otpHash: hashOtp(otp),
        expiresAt: new Date(
          now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000
        ),
        lastSentAt: now,
      },
    });
  });

  try {
    await sendOtpEmail(user.email, otp);
  } catch (error) {
    // Invalidate the request if the email could not be delivered.
    await prisma.passwordReset.updateMany({
      where: {
        userAccountId: user.userAccountId,
        otpHash: hashOtp(otp),
        consumedAt: null,
      },
      data: {
        consumedAt: new Date(),
      },
    });

    throw error;
  }

  return {
    message: GENERIC_MESSAGE,
  };
};

// Verifies the submitted OTP and creates a temporary reset token.
export const verifyPasswordResetOtp = async ({ email, otp }) => {
  const user = await prisma.userAccount.findUnique({
    where: { email },
    select: { userAccountId: true },
  });

  if (!user) {
    throw createError("Invalid or expired OTP.", 400);
  }

  const resetRequest = await prisma.passwordReset.findFirst({
    where: {
      userAccountId: user.userAccountId,
      consumedAt: null,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const now = new Date();

  if (
    !resetRequest ||
    resetRequest.verifiedAt ||
    resetRequest.expiresAt <= now ||
    resetRequest.attempts >= MAX_OTP_ATTEMPTS
  ) {
    throw createError("Invalid or expired OTP.", 400);
  }

  if (!compareOtp(otp, resetRequest.otpHash)) {
    await prisma.passwordReset.update({
      where: {
        passwordResetId: resetRequest.passwordResetId,
      },
      data: {
        attempts: {
          increment: 1,
        },
      },
    });

    throw createError("Invalid or expired OTP.", 400);
  }

  const resetToken = generateResetToken();
  const resetTokenHash = hashResetToken(resetToken);

  // Only one request can successfully verify this OTP.
  const result = await prisma.passwordReset.updateMany({
    where: {
      passwordResetId: resetRequest.passwordResetId,
      consumedAt: null,
      verifiedAt: null,
      expiresAt: {
        gt: now,
      },
      attempts: {
        lt: MAX_OTP_ATTEMPTS,
      },
    },
    data: {
      verifiedAt: now,
      resetTokenHash,
      resetTokenExpiresAt: new Date(
        now.getTime() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000
      ),
    },
  });

  if (result.count !== 1) {
    throw createError("Invalid or expired OTP.", 400);
  }

  return {
    message: "OTP verified successfully.",
    resetToken,
  };
};

// Updates the user's password using a verified reset token.
export const resetUserPassword = async ({ resetToken, newPassword }) => {
  const resetTokenHash = hashResetToken(resetToken);
  const now = new Date();

  const resetRequest = await prisma.passwordReset.findFirst({
    where: {
      resetTokenHash,
      verifiedAt: {
        not: null,
      },
      resetTokenExpiresAt: {
        gt: now,
      },
      consumedAt: null,
    },
  });

  if (!resetRequest) {
    throw createError("Invalid or expired password-reset token.", 400);
  }

  const hashedPassword = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);

  // Update the password and consume the token in one transaction.
  await prisma.$transaction(async (tx) => {
    const result = await tx.passwordReset.updateMany({
      where: {
        passwordResetId: resetRequest.passwordResetId,
        resetTokenHash,
        consumedAt: null,
        resetTokenExpiresAt: {
          gt: now,
        },
      },
      data: {
        consumedAt: now,
      },
    });

    if (result.count !== 1) {
      throw createError("Invalid or expired password-reset token.", 400);
    }

    await tx.userAccount.update({
      where: {
        userAccountId: resetRequest.userAccountId,
      },
      data: {
        password: hashedPassword,
        updatedOn: now,
      },
    });
  });

  return {
    message: "Password has been reset successfully. Please log in again.",
  };
};

// Resends an OTP while enforcing the resend cooldown.
export const resendPasswordResetOtp = async ({ email }) => {
  const user = await prisma.userAccount.findUnique({
    where: { email },
    select: {
      userAccountId: true,
      email: true,
      status: true,
    },
  });

  if (!user || user.status !== "ACTIVE") {
    return {
      message: GENERIC_MESSAGE,
    };
  }

  const resetRequest = await prisma.passwordReset.findFirst({
    where: {
      userAccountId: user.userAccountId,
      consumedAt: null,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (!resetRequest || resetRequest.verifiedAt) {
    return {
      message: GENERIC_MESSAGE,
    };
  }

  const now = new Date();
  const elapsedSeconds =
    (now.getTime() - resetRequest.lastSentAt.getTime()) / 1000;

  if (elapsedSeconds < OTP_RESEND_COOLDOWN_SECONDS) {
    const remainingSeconds = Math.ceil(
      OTP_RESEND_COOLDOWN_SECONDS - elapsedSeconds
    );

    throw createError(
      `Please wait ${remainingSeconds} seconds before requesting another OTP.`,
      429
    );
  }

  const otp = generateOtp();

  // Replace the old OTP and reset its expiry and attempt counter.
  const result = await prisma.passwordReset.updateMany({
    where: {
      passwordResetId: resetRequest.passwordResetId,
      consumedAt: null,
      verifiedAt: null,
    },
    data: {
      otpHash: hashOtp(otp),
      expiresAt: new Date(
        now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000
      ),
      attempts: 0,
      lastSentAt: now,
      resetTokenHash: null,
      resetTokenExpiresAt: null,
    },
  });

  if (result.count !== 1) {
    throw createError("Unable to resend OTP. Please try again.", 400);
  }

  try {
    await sendOtpEmail(user.email, otp);
  } catch (error) {
    await prisma.passwordReset.updateMany({
      where: {
        passwordResetId: resetRequest.passwordResetId,
        otpHash: hashOtp(otp),
        consumedAt: null,
      },
      data: {
        consumedAt: new Date(),
      },
    });

    throw error;
  }

  return {
    message: GENERIC_MESSAGE,
  };
};
