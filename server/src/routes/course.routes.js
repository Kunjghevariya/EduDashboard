import express from "express";

import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controllers/course.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";

const router = express.Router();

router.get("/", protect, getCourses);

router.get("/:id", protect, getCourseById);

router.post(
  "/",
  protect,
  authorizeRoles("TEACHER", "ADMIN"),
  createCourse
);

router.put(
  "/:id",
  protect,
  authorizeRoles("TEACHER", "ADMIN"),
  updateCourse
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("ADMIN"),
  deleteCourse
);

export default router;