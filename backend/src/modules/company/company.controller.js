
import { registerCompany } from "./company.service.js";

// Handles company registration requests and returns the created summary with HTTP 201.
// Parameters: req - Express request, res - Express response, next - Next middleware callback.
export const registerCompanyController = async (req, res, next) => {
  try {
    // Stores the registered company and admin summary returned by the service.
    const result = await registerCompany(req.body);

    return res.status(201).json({
      success: true,
      message: "Company registration submitted successfully.",
      data: result,
    });
  } catch (error) {
    // Forwards registration or database errors to the centralized error middleware.
    next(error);
  }
};
