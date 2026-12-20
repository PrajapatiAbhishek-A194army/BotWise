
import { loginUser } from "./auth.service.js";

export const loginController = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);

    if (result.token) {
      res.cookie("botwise_token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });
    }

    // Never expose the JWT in the response body.
    const { token, ...safeResult } = result;

    return res.status(200).json({
      success: true,
      message: result.message,
      data: safeResult,
    });
  } catch (error) {
    return next(error);
  }
};

export const getCurrentUserController = (req, res) => {
  const user = {
    userAccountId: req.user.userAccountId,
    fullName: req.user.fullName,
    email: req.user.email,
    role: req.user.role,
  };

  return res.status(200).json({
    success: true,
    message: "Authentication successful.",
    data: {
      user,
      company: req.user.company,
    },
  });
};

export const logoutController = (req, res) => {
  res.clearCookie("botwise_token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};
