
const authorizeCompanyAccess = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please log in.",
    });
  }

  // Super Admin can access cross-company resources.
  if (req.user.role === "SUPER_ADMIN") {
    return next();
  }

  // Company users must have an associated company.
  if (!req.user.companyId) {
    return res.status(403).json({
      success: false,
      message: "Your account is not associated with a company.",
    });
  }

  // Check the company ID from the requested resource.
  const requestedCompanyId = req.params.companyId;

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
