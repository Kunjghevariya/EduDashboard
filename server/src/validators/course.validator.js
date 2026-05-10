import { z } from "zod";

export const createCourseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Course title is required"),
  description: z
    .string()
    .trim()
    .min(
      10,
      "Description must contain at least 10 characters"
    ),
  thumbnail: z
    .string()
    .trim()
    .min(1, "Course thumbnail is required"),
  category: z
    .string()
    .trim()
    .min(2, "Course category is required"),
  teacherId: z
    .union([
      z.coerce.number().int().positive(),
      z.null(),
    ])
    .optional(),
});

export const updateCourseSchema =
  createCourseSchema.partial();
