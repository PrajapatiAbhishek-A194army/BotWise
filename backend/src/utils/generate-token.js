
import jwt from "jsonwebtoken";

const generateToken = (user) => {
  return jwt.sign(
    {
      userAccountId: user.userAccountId.toString(),
      role: user.role,
      companyId: user.companyId
        ? user.companyId.toString()
        : null,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );
};

export default generateToken;
