import express from "express";

import {
  getProfile,
  getAllUsers,
  updateUserRole,
  deleteUser,
  createUserByAdmin,
} from "../controllers/user.controller.js";

import { protect } from "../middleware/auth.middleware.js";

import { authorizeRoles } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  createManagedUserSchema,
  createTeacherSchema,
} from "../validators/user.validator.js";

const router = express.Router();

router.get(
  "/profile",
  protect,
  getProfile
);

router.get(
  "/",
  protect,
  authorizeRoles("ADMIN"),
  getAllUsers
);

router.post(
  "/teachers",
  protect,
  authorizeRoles("ADMIN"),
  validate(createTeacherSchema),
  createUserByAdmin
);

router.post(
  "/create",
  protect,
  authorizeRoles("ADMIN"),
  validate(createManagedUserSchema),
  createUserByAdmin
);

router.put(
  "/:id/role",
  protect,
  authorizeRoles("ADMIN"),
  updateUserRole
);

router.delete(
  "/:id",
  protect,
  authorizeRoles("ADMIN"),
  deleteUser
);

export default router;
