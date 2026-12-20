
import bcrypt from "bcryptjs";
import prisma from "../../config/prisma.js";
import generateToken from "../../utils/generate-token.js";

export const loginUser = async ({ email, password }) => {
  // 1. Find the account by email.
  const user = await prisma.userAccount.findUnique({
    where: { email },
  });

  if (!user) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  // 2. Verify the password.
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordValid) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  // 3. Handle Super Admin login.
  if (user.role === "SUPER_ADMIN") {
    if (user.status !== "ACTIVE") {
      const error = new Error("Your account is currently inactive.");
      error.statusCode = 403;
      throw error;
    }

    return {
      loginStatus: "APPROVED",
      message: "Super Admin credentials verified successfully.",
      token: generateToken(user),
      admin: {
        userAccountId: user.userAccountId.toString(),
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }

  // 4. Company users must belong to a company.
  if (!user.companyId) {
    const error = new Error("User is not associated with a company.");
    error.statusCode = 403;
    throw error;
  }

  const company = await prisma.company.findUnique({
    where: {
      companyId: user.companyId,
    },
  });

  if (!company) {
    const error = new Error("Associated company was not found.");
    error.statusCode = 404;
    throw error;
  }

  // 5. Handle pending registration.
  if (company.registrationStatus === "PENDING") {
    return {
      loginStatus: "PENDING_APPROVAL",
      message: "Your company registration is awaiting approval.",
      company: {
        companyId: company.companyId.toString(),
        companyName: company.companyName,
      },
      user: {
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    };
  }

  // 6. Handle rejected registration.
  if (company.registrationStatus === "REJECTED") {
    return {
      loginStatus: "REJECTED",
      message: "Your company registration has been rejected.",
      registrationRemark: company.registrationRemark,
    };
  }

  // 7. Check company and user activation.
  if (
    company.registrationStatus !== "APPROVED" ||
    company.status !== "ACTIVE"
  ) {
    const error = new Error("Your company account is currently inactive.");
    error.statusCode = 403;
    throw error;
  }

  if (user.status !== "ACTIVE") {
    const error = new Error("Your account is currently inactive.");
    error.statusCode = 403;
    throw error;
  }

  // 8. Return approved company-user login result.
  return {
    loginStatus: "APPROVED",
    message: "Credentials verified successfully.",
    token: generateToken(user),
    company: {
      companyId: company.companyId.toString(),
      companyName: company.companyName,
    },
    user: {
      userAccountId: user.userAccountId.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  };
};
