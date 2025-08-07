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

export const passwordSchemaShape = z
  .string()
  .min(1, { message: "Password is required" })
  .refine(
    (val) =>
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_])[A-Za-z\d\W_]{10,}$/.test(val),
    {
      message:
        "Password must be at least 10 characters and include an uppercase letter, a lowercase letter, a number, and a special character",
    }
  );

export const doublePasswordShape = {
  password: passwordSchemaShape,
  password_confirmation: z
    .string()
    .min(1, { message: "Confirm Password is required" }),
};

export const signUpSchema = z
  .object({
    full_name: z.string().min(1, { message: "Full name is required" }),
  })
  .and(emailSchema)
  .and(z.object(doublePasswordShape))
  .refine((data) => data.password === data.password_confirmation, {
    path: ["password_confirmation"],
    message: "Passwords do not match",
  });

export type TSignUpSchema = z.infer<typeof signUpSchema>;
