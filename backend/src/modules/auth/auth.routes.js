
import express from "express";

import {
  loginController,
  getCurrentUserController,
  logoutController,
} from "./auth.controller.js";

import { authLoginSchema } from "./auth.schema.js";

import validate from "../../middlewares/validate.middleware.js";
import authenticateToken from "../../middlewares/authenticate.middleware.js";

const router = express.Router();

// Common login endpoint for all account roles.
router.post(
  "/login",
  validate(authLoginSchema),
  loginController
);

// Return the authenticated user's current database information.
router.get(
  "/me",
  authenticateToken,
  getCurrentUserController
);

// Clear the authentication cookie.
router.post("/logout", logoutController);

export default router;
