import { z } from "zod";

export const createQuizSchema = z.object({
  title: z
    .string()
    .min(3, "Quiz title is required"),

  duration: z.coerce
    .number()
    .min(1, "Duration must be greater than 0"),

  difficulty: z
    .enum([
      "BEGINNER",
      "INTERMEDIATE",
      "ADVANCED",
    ])
    .default("INTERMEDIATE"),

  courseId: z.coerce
    .number()
    .int()
    .positive("Course id is required"),

  questions: z
    .array(
      z.object({
        question: z
          .string()
          .min(
            5,
            "Question must contain minimum 5 characters"
          ),

        optionA: z.string().min(1),

        optionB: z.string().min(1),

        optionC: z.string().min(1),

        optionD: z.string().min(1),

        correctAnswer: z.string().min(1),
      })
    )
    .min(1, "At least one question is required"),
});
