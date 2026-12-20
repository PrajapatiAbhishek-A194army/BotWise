
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

const authenticateToken = async (req, res, next) => {
  const token = req.cookies?.botwise_token;

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authentication cookie is required. Please log in.",
    });
  }

  let decoded;

  // 1. Verify JWT.
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);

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
    // 2. Fetch the latest user and company information.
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

    // 3. Check whether the account exists.
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Account not found. Please log in again.",
      });
    }

    // 4. Check the current user account status.
    if (user.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive or suspended.",
      });
    }

    // 5. Super Admin does not belong to a company.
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

    // 6. Company users must belong to an existing company.
    if (!user.companyId || !user.company) {
      return res.status(403).json({
        success: false,
        message: "Your account is not associated with a valid company.",
      });
    }

    // 7. Check company registration status.
    if (user.company.registrationStatus !== "APPROVED") {
      return res.status(403).json({
        success: false,
        message: "Your company registration is not approved.",
      });
    }

    // 8. Check company account status.
    if (user.company.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your company account is inactive or suspended.",
      });
    }

    // 9. Attach verified user and company information.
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
    return next(error);
  }
};

export default authenticateToken;
