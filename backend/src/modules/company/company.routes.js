
import { Router } from "express";

import { registerCompanyController } from "./company.controller.js";
import { companyRegistrationSchema } from "./company.schema.js";
import validate from "../../middlewares/validate.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(companyRegistrationSchema),
  registerCompanyController
);

export default router;
