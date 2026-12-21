
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

// Verifies the JWT cookie, loads the latest user/company state, and attaches req.user.
// Parameters: req - Express request, res - Express response, next - Next middleware callback.
const authenticateToken = async (req, res, next) => {
  // Stores the JWT read from the HTTP-only authentication cookie.
  const token = req.cookies?.botwise_token;

  // Rejects the request when no authentication cookie is present.
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authentication cookie is required. Please log in.",
    });
  }

  // Stores the decoded payload returned after verifying the JWT signature.
  let decoded;

  // 1. Verify the JWT signature and validate its required userAccountId claim.
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Rejects malformed payloads or non-numeric user IDs before querying BigInt in Postgres.
    if (
      typeof decoded === "string" ||
      !decoded.userAccountId ||
      !/^\d+$/.test(decoded.userAccountId)
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token.",
      });
    }
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token.",
    });
  }

  try {
    // 2. Fetch the latest user and company record so role/status changes take effect immediately.
    const user = await prisma.userAccount.findUnique({
      where: {
        userAccountId: BigInt(decoded.userAccountId),
      },
      select: {
        userAccountId: true,
        fullName: true,
        email: true,
        role: true,
        companyId: true,
        status: true,
        company: {
          select: {
            companyId: true,
            companyName: true,
            registrationStatus: true,
            status: true,
          },
        },
      },
    });

    // 3. Rejects tokens whose user account no longer exists in the database.
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Account not found. Please log in again.",
      });
    }

    // 4. Blocks inactive or suspended accounts even if their JWT is still valid.
    if (user.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive or suspended.",
      });
    }

    // 5. Attaches Super Admin context with null company fields since they manage all tenants.
    if (user.role === "SUPER_ADMIN") {
      req.user = {
        userAccountId: user.userAccountId.toString(),
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        companyId: null,
        company: null,
      };

      return next();
    }

    // 6. Ensures company users are still linked to an existing company record.
    if (!user.companyId || !user.company) {
      return res.status(403).json({
        success: false,
        message: "Your account is not associated with a valid company.",
      });
    }

    // 7. Allows access only when the user's company registration has been approved.
    if (user.company.registrationStatus !== "APPROVED") {
      return res.status(403).json({
        success: false,
        message: "Your company registration is not approved.",
      });
    }

    // 8. Blocks users whose company has been deactivated or suspended.
    if (user.company.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your company account is inactive or suspended.",
      });
    }

    // 9. Attaches verified user and company details (with stringified BigInt IDs) to req.user.
    req.user = {
      userAccountId: user.userAccountId.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      companyId: user.companyId.toString(),
      company: {
        companyId: user.company.companyId.toString(),
        companyName: user.company.companyName,
      },
    };

    return next();
  } catch (error) {
    // Forwards unexpected database or runtime errors to the centralized error middleware.
    return next(error);
  }
};

export default authenticateToken;
