import { z } from "zod";

// ✅ Schema for requesting OTP
export const requestOtpSchema = z.object({
  emailOrPhone: z
    .string()
    .min(1, "Email or phone is required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/; // adjust if you support country codes
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      { message: "Enter a valid email or phone number" }
    ),
});

export const verifyOtpSchema = requestOtpSchema.extend({
  otp: z
    .string()
    .min(4, "OTP must be 6 digits") // message says 6 digits, but min is 4
    .max(10, "OTP must be at most 10 digits") // max is 6, message says 10 digits
    .regex(/^[0-9]+$/, "OTP must contain only numbers"),
});

export const SignUpSchema = requestOtpSchema
  .extend({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(32, "Password must be at most 32 characters"),
    newPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters")
      .max(32, "Confirm Password must be at most 32 characters"),
  })
  .refine((data) => data.password === data.newPassword, {
    message: "Passwords do not match",
    path: ["newPassword"], // attaches error to confirm password field
  });
