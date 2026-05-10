import express from "express";

import {
  getAnalytics,
  getAnalyticsOverview,
  getLeaderboard,
} from "../controllers/analytics.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(
  "/overview",
  protect,
  getAnalyticsOverview
);

router.get(
  "/leaderboard",
  protect,
  getLeaderboard
);

router.get("/", protect, getAnalytics);

export default router;
