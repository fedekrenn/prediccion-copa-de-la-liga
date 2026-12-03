import { z } from "zod";

export const ValidUser = z.object({
  email: z
    .email({ error: "Invalid email format" })
    .min(10, { error: "Email must be at least 10 characters" }),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters" }),
});
