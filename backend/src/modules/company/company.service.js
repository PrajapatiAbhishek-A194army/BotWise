
import bcrypt from "bcryptjs";
import prisma from "../../config/prisma.js";

// Registers a new company (pending approval) and its initial Company Admin inside one DB transaction.
// Parameter: registrationData - Validated company and admin fields from the request body.
export const registerCompany = async (registrationData) => {
  // Extracts the validated company and admin fields needed for creation.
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

  // 1. Queries PostgreSQL to ensure the administrator email is not already registered.
  const existingUser = await prisma.userAccount.findUnique({
    where: { email },
  });

  // Returns HTTP 409 Conflict when an account with this email already exists.
  if (existingUser) {
    // Stores the conflict error thrown for duplicate admin emails.
    const error = new Error("This admin email is already registered.");
    error.statusCode = 409;
    throw error;
  }

  // 2. Stores the bcrypt hash of the admin password so plain text is never persisted.
  const hashedPassword = await bcrypt.hash(password, 12);

  // 3. Creates both records atomically so a failure rolls back the entire registration.
  const result = await prisma.$transaction(async (tx) => {
    // Creates the company record in PENDING/INACTIVE state awaiting Super Admin approval.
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

    // Creates the linked Company Admin account in INACTIVE state until approval.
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

  // 4. Returns only non-sensitive fields with the BigInt companyId converted to a string.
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
