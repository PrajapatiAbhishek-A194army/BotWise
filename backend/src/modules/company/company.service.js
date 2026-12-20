
import bcrypt from "bcryptjs";
import prisma from "../../config/prisma.js";

export const registerCompany = async (registrationData) => {
  const {
    companyName,
    address,
    website,
    contactEmail,
    contactPhone,
    fullName,
    email,
    password,
  } = registrationData;

  // 1. Check whether the administrator email already exists.
  const existingUser = await prisma.userAccount.findUnique({
    where: { email },
  });

  if (existingUser) {
    const error = new Error("This admin email is already registered.");
    error.statusCode = 409;
    throw error;
  }

  // 2. Hash the administrator password.
  const hashedPassword = await bcrypt.hash(password, 12);

  // 3. Create company and administrator in one transaction.
  const result = await prisma.$transaction(async (tx) => {
    const company = await tx.company.create({
      data: {
        companyName,
        address,
        website: website || null,
        contactEmail,
        contactPhone: contactPhone || null,
        registrationStatus: "PENDING",
        status: "INACTIVE",
        createdOn: new Date(),
        updatedOn: new Date(),
      },
    });

    const admin = await tx.userAccount.create({
      data: {
        companyId: company.companyId,
        fullName,
        email,
        password: hashedPassword,
        role: "COMPANY_ADMIN",
        status: "INACTIVE",
        createdOn: new Date(),
        updatedOn: new Date(),
      },
    });

    return { company, admin };
  });

  // 4. Return safe information only.
  return {
    companyId: result.company.companyId.toString(),
    companyName: result.company.companyName,
    registrationStatus: result.company.registrationStatus,
    admin: {
      fullName: result.admin.fullName,
      email: result.admin.email,
      role: result.admin.role,
      status: result.admin.status,
    },
  };
};
