
import { loginUser } from "./auth.service.js";

// Authenticates the user, sets the HTTP-only JWT cookie if approved, and returns safe data.
// Parameters: req - Express request, res - Express response, next - Next middleware callback.
export const loginController = async (req, res, next) => {
  try {
    // Runs login business logic and receives status, user info, and optional JWT.
    const result = await loginUser(req.body);

    // Sets the authentication cookie only when the user is approved to sign in.
    if (result.token) {
      res.cookie("botwise_token", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
      });
    }

    // Strips the raw JWT from the JSON body so client scripts cannot read it.
    const { token, ...safeResult } = result;

    return res.status(200).json({
      success: true,
      message: result.message,
      data: safeResult,
    });
  } catch (error) {
    // Forwards login or database errors to the centralized error middleware.
    return next(error);
  }
};

// Returns the currently authenticated user's profile and company attached by authenticateToken.
// Parameters: req - Express request, res - Express response.
export const getCurrentUserController = (req, res) => {
  // Selects the safe user fields to expose to the frontend client.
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

// Removes the HTTP-only authentication cookie using the same options used when setting it.
// Parameters: req - Express request, res - Express response.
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
