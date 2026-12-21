
import { Router } from "express";

import { registerCompanyController } from "./company.controller.js";
import { companyRegistrationSchema } from "./company.schema.js";
import validate from "../../middlewares/validate.middleware.js";

// Creates the Express router for company-related endpoints.
const router = Router();

// Submits a new company registration and its initial admin account after validating input.
router.post(
  "/register",
  validate(companyRegistrationSchema),
  registerCompanyController
);

export default router;
