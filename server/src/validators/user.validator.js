import { z } from "zod";

export const createManagedUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name is required"),
  email: z.string().trim().email(),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
  role: z
    .enum(["TEACHER", "ADMIN", "STUDENT"])
    .default("TEACHER"),
});

export const createTeacherSchema =
  createManagedUserSchema.extend({
    role: z.literal("TEACHER").default("TEACHER"),
  });
