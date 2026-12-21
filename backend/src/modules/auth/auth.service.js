
import bcrypt from "bcryptjs";
import prisma from "../../config/prisma.js";
import generateToken from "../../utils/generate-token.js";

// Verifies user credentials, checks account/company approval status, and issues a JWT if allowed.
// Parameter: credentials ({ email, password }) - Validated login credentials from the request body.
export const loginUser = async ({ email, password }) => {
  // 1. Queries PostgreSQL for the user account matching the normalized email.
  const user = await prisma.userAccount.findUnique({
    where: { email },
  });

  // Returns a generic 401 error so callers cannot tell whether the email exists.
  if (!user) {
    // Stores the HTTP 401 error thrown when no matching user account exists.
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  // 2. Compares the submitted plain-text password against the stored bcrypt hash.
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password
  );

  // Rejects the login with the same generic error message when the password does not match.
  if (!isPasswordValid) {
    // Stores the HTTP 401 error thrown when password verification fails.
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  // 3. Handles Super Admin logins without requiring an associated company.
  if (user.role === "SUPER_ADMIN") {
    // Blocks inactive or suspended Super Admin accounts from signing in.
    if (user.status !== "ACTIVE") {
      // Stores the HTTP 403 error thrown for inactive Super Admin accounts.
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

  // 4. Ensures non-Super Admin users are linked to a company record.
  if (!user.companyId) {
    // Stores the HTTP 403 error thrown when a company user lacks a companyId.
    const error = new Error("User is not associated with a company.");
    error.statusCode = 403;
    throw error;
  }

  // Queries PostgreSQL for the company associated with the user's account.
  const company = await prisma.company.findUnique({
    where: {
      companyId: user.companyId,
    },
  });

  // Stops login when the referenced company record is missing.
  if (!company) {
    // Stores the HTTP 404 error thrown when the user's company cannot be found.
    const error = new Error("Associated company was not found.");
    error.statusCode = 404;
    throw error;
  }

  // 5. Returns a pending status without a JWT while the company awaits Super Admin approval.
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

  // 6. Returns a rejected status and remark without a JWT when registration was declined.
  if (company.registrationStatus === "REJECTED") {
    return {
      loginStatus: "REJECTED",
      message: "Your company registration has been rejected.",
      registrationRemark: company.registrationRemark,
    };
  }

  // 7. Allows dashboard login only when both the company and user account are approved and active.
  if (
    company.registrationStatus !== "APPROVED" ||
    company.status !== "ACTIVE"
  ) {
    // Stores the HTTP 403 error thrown for unapproved or inactive companies.
    const error = new Error("Your company account is currently inactive.");
    error.statusCode = 403;
    throw error;
  }

  // Blocks inactive or suspended company users even when their company is active.
  if (user.status !== "ACTIVE") {
    // Stores the HTTP 403 error thrown for inactive company user accounts.
    const error = new Error("Your account is currently inactive.");
    error.statusCode = 403;
    throw error;
  }

  // 8. Returns the approved company user payload along with a freshly signed JWT.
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
