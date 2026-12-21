
import { z } from "zod";

// Validates and normalizes the email and password submitted during login.
export const authLoginSchema = z.object({
  // Trims whitespace, checks email format/length, and lowercases for consistent lookup.
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .toLowerCase(),

  // Requires a non-empty password within bcrypt's 72-byte input limit.
  password: z
    .string()
    .min(1, "Password is required.")
    // Rejects passwords exceeding 72 UTF-8 bytes to avoid silent bcrypt truncation.
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Invalid password."
    ),
});
