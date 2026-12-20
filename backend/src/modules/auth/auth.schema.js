
import { z } from "zod";

export const authLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .toLowerCase(),

  password: z
    .string()
    .min(1, "Password is required.")
    .refine(
      (password) => Buffer.byteLength(password, "utf8") <= 72,
      "Invalid password."
    ),
});
