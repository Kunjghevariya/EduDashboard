import express from "express";

import {
  createLesson,
  markLessonCompleted,
  getLessonsByCourse,
} from "../controllers/lesson.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createLessonSchema } from "../validators/lesson.validator.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorizeRoles("TEACHER", "ADMIN"),
  validate(createLessonSchema),
  createLesson
);

router.put(
  "/:id/complete",
  protect,
  authorizeRoles("STUDENT"),
  markLessonCompleted
);

router.get(
  "/course/:courseId",
  protect,
  getLessonsByCourse
);

export default router;
