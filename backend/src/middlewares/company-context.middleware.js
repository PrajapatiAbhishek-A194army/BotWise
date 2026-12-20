
const requireCompanyContext = (req, res, next) => {
  // Authentication must happen first.
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  // Super Admin is not restricted to one company.
  if (req.user.role === "SUPER_ADMIN") {
    return res.status(403).json({
      success: false,
      message: "This operation requires a company account.",
    });
  }

  // Company Admin and Employee must have a valid company ID.
  if (
    !req.user.companyId ||
    !/^\d+$/.test(req.user.companyId)
  ) {
    return res.status(403).json({
      success: false,
      message: "Valid company context is required.",
    });
  }

  req.companyId = BigInt(req.user.companyId);

  next();
};

export default requireCompanyContext;
