
import { z } from "zod";

// Converts empty strings to undefined so an optional website URL passes validation when omitted.
const optionalWebsite = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .trim()
    .max(150, "Website must not exceed 150 characters.")
    .url("Please enter a valid website URL.")
    .optional()
);

// Converts empty strings to undefined and validates optional phone number characters and length.
const optionalPhone = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .trim()
    .max(15, "Phone number must not exceed 15 characters.")
    .regex(
      /^[+0-9\s()-]+$/,
      "Please enter a valid phone number."
    )
    .optional()
);

// Validates and normalizes the payload submitted when registering a new company and its admin.
export const companyRegistrationSchema = z.object({
  // Requires a trimmed company name within the database column limit.
  companyName: z
    .string()
    .trim()
    .min(1, "Company name is required.")
    .max(100, "Company name must not exceed 100 characters."),

  // Requires a trimmed company address within the database column limit.
  address: z
    .string()
    .trim()
    .min(1, "Company address is required.")
    .max(200, "Address must not exceed 200 characters."),

  // Validates the optional company website URL.
  website: optionalWebsite,

  // Requires a valid, lowercased company contact email.
  contactEmail: z
    .string()
    .trim()
    .email("Please enter a valid company email.")
    .max(254, "Company email must not exceed 254 characters.")
    .toLowerCase(),

  // Validates the optional company contact phone number.
  contactPhone: optionalPhone,

  // Requires the initial Company Admin's full name.
  fullName: z
    .string()
    .trim()
    .min(1, "Admin name is required.")
    .max(100, "Admin name must not exceed 100 characters."),

  // Requires a valid, lowercased login email for the initial Company Admin.
  email: z
    .string()
    .trim()
    .email("Please enter a valid admin email.")
    .max(254, "Admin email must not exceed 254 characters.")
    .toLowerCase(),

  // Requires at least 8 characters and caps byte length at bcrypt's 72-byte limit.
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    // Prevents bcrypt from silently ignoring bytes past 72 UTF-8 bytes.
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password must not exceed 72 bytes."
    ),
});
