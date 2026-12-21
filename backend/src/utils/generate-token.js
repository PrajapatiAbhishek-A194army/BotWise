
import jwt from "jsonwebtoken";

// Signs a JWT containing the user's ID, role, and company ID for cookie authentication.
// Parameter: user - The verified UserAccount record from PostgreSQL.
const generateToken = (user) => {
  return jwt.sign(
    {
      // Converts BigInt IDs to strings because JSON payloads cannot serialize BigInt directly.
      userAccountId: user.userAccountId.toString(),
      role: user.role,
      // Keeps companyId as null for Super Admins who do not belong to a specific company.
      companyId: user.companyId
        ? user.companyId.toString()
        : null,
    },
    process.env.JWT_SECRET,
    {
      // Uses the configured token lifetime, defaulting to one day.
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );
};

export default generateToken;
