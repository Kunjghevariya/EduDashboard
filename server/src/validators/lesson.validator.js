import { z } from "zod";

export const createLessonSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Lesson title is required"),
  courseId: z.coerce
    .number()
    .int()
    .positive("Course id is required"),
});
