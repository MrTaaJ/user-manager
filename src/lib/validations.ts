import { z } from "zod";

export const emailSchema = z.object({
  email: z
    .string()
    .email("Invalid email")
    .min(1, { message: "Email is required" }),
});

export const loginSchema = emailSchema.extend({
  password: z.string().min(1, { message: "Password is required" }),
});

export type TEmailSchema = z.infer<typeof emailSchema>;
export type TLoginSchema = z.infer<typeof loginSchema>;

