
import { z } from "zod";

const optionalWebsite = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .trim()
    .max(150, "Website must not exceed 150 characters.")
    .url("Please enter a valid website URL.")
    .optional()
);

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

export const companyRegistrationSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(1, "Company name is required.")
    .max(100, "Company name must not exceed 100 characters."),

  address: z
    .string()
    .trim()
    .min(1, "Company address is required.")
    .max(200, "Address must not exceed 200 characters."),

  website: optionalWebsite,

  contactEmail: z
    .string()
    .trim()
    .email("Please enter a valid company email.")
    .max(254, "Company email must not exceed 254 characters.")
    .toLowerCase(),

  contactPhone: optionalPhone,

  fullName: z
    .string()
    .trim()
    .min(1, "Admin name is required.")
    .max(100, "Admin name must not exceed 100 characters."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid admin email.")
    .max(254, "Admin email must not exceed 254 characters.")
    .toLowerCase(),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters.")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Password must not exceed 72 bytes."
    ),
});
