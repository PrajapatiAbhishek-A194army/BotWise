
// Ensures a valid company account context exists and attaches req.companyId as a BigInt.
// Parameters: req - Express request, res - Express response, next - Next middleware callback.
const requireCompanyContext = (req, res, next) => {
  // Ensures authentication ran before verifying the company context.
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  // Blocks Super Admins from company-scoped endpoints that require a single tenant ID.
  if (req.user.role === "SUPER_ADMIN") {
    return res.status(403).json({
      success: false,
      message: "This operation requires a company account.",
    });
  }

  // Validates that companyId is present and strictly numeric before converting to BigInt.
  if (
    !req.user.companyId ||
    !/^\d+$/.test(req.user.companyId)
  ) {
    return res.status(403).json({
      success: false,
      message: "Valid company context is required.",
    });
  }

  // Attaches the verified company ID as a BigInt for direct use in Prisma queries.
  req.companyId = BigInt(req.user.companyId);

  next();
};

export default requireCompanyContext;
