
// Prevents company users from accessing another tenant's resources via route params.
// Parameters: req - Express request, res - Express response, next - Next middleware callback.
const authorizeCompanyAccess = (req, res, next) => {
  // Ensures authentication middleware ran before checking company ownership.
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please log in.",
    });
  }

  // Allows Super Admins to access resources belonging to any company.
  if (req.user.role === "SUPER_ADMIN") {
    return next();
  }

  // Blocks non-admin users who are not linked to a company.
  if (!req.user.companyId) {
    return res.status(403).json({
      success: false,
      message: "Your account is not associated with a company.",
    });
  }

  // Stores the target company ID requested in the route URL parameters.
  const requestedCompanyId = req.params.companyId;

  // Rejects the request when a company user tries to access a different company's data.
  if (
    requestedCompanyId &&
    requestedCompanyId !== req.user.companyId
  ) {
    return res.status(403).json({
      success: false,
      message: "You cannot access another company's resources.",
    });
  }

  next();
};

export default authorizeCompanyAccess;
