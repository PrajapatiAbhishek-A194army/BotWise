
// Creates a middleware that allows only users with one of the specified roles.
// Parameter: allowedRoles - Role names permitted to access the protected route.
const authorizeRoles = (...allowedRoles) => {
  // Checks the authenticated user's role against the permitted list for this route.
  // Parameters: req - Express request, res - Express response, next - Next middleware callback.
  return (req, res, next) => {
    // Ensures authentication ran before checking role permissions.
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    // Blocks access when the user's role is not included in allowedRoles.
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
    }

    next();
  };
};

export default authorizeRoles;
