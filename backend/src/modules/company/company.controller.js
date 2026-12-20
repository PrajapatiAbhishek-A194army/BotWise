
import { registerCompany } from "./company.service.js";

export const registerCompanyController = async (req, res, next) => {
  try {
    const result = await registerCompany(req.body);

    return res.status(201).json({
      success: true,
      message: "Company registration submitted successfully.",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
