
import express from "express";

import {
  loginController,
  getCurrentUserController,
  logoutController,
} from "./auth.controller.js";

import { authLoginSchema } from "./auth.schema.js";

import validate from "../../middlewares/validate.middleware.js";
import authenticateToken from "../../middlewares/authenticate.middleware.js";

// Creates the Express router for authentication-related endpoints.
const router = express.Router();

// Handles login for Super Admins, Company Admins, and Employees after validating input.
router.post(
  "/login",
  validate(authLoginSchema),
  loginController
);

// Returns the authenticated user's latest account and company details from the database.
router.get(
  "/me",
  authenticateToken,
  getCurrentUserController
);

// Clears the HTTP-only authentication cookie to log the user out.
router.post("/logout", logoutController);

export default router;
