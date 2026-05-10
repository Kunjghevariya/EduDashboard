import express from "express";

import {
  createQuiz,
  getQuizzes,
  getQuizById,
  submitQuiz,
  deleteQuiz,
} from "../controllers/quiz.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";

import { validate } from "../middleware/validate.middleware.js";

import { createQuizSchema } from "../validators/quiz.validator.js";

const router = express.Router();

router.get(
  "/",
  protect,
  getQuizzes
);

router.get(
  "/:id",
  protect,
  getQuizById
);

router.post(
  "/",
  protect,
  authorizeRoles("TEACHER", "ADMIN"),
  validate(createQuizSchema),
  createQuiz
);

router.post(
  "/:id/submit",
  protect,
  authorizeRoles("STUDENT"),
  submitQuiz
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("ADMIN"),
  deleteQuiz
);

export default router;