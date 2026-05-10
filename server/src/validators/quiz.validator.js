import { z } from "zod";

export const createQuizSchema = z.object({
  title: z
    .string()
    .min(3, "Quiz title is required"),

  duration: z
    .number()
    .min(1, "Duration must be greater than 0"),

  courseId: z.number(),

  questions: z
    .array(
      z.object({
        question: z
          .string()
          .min(
            5,
            "Question must contain minimum 5 characters"
          ),

        optionA: z.string(),

        optionB: z.string(),

        optionC: z.string(),

        optionD: z.string(),

        correctAnswer: z.string(),
      })
    )
    .min(1, "At least one question is required"),
});