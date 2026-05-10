import { sendResponse } from "../utils/response.js";
import {
  getAnalyticsData,
  getDashboardOverview,
  getLeaderboardData,
} from "../services/analytics.service.js";

export const getAnalytics = async (
  req,
  res,
  next
) => {
  try {
    const analytics = await getAnalyticsData(
      req.user.id
    );

    sendResponse({
      res,
      message: "Analytics fetched successfully",
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
};

export const getAnalyticsOverview = async (
  req,
  res,
  next
) => {
  try {
    const overview =
      await getDashboardOverview(req.user.id);

    sendResponse({
      res,
      message: "Dashboard overview fetched successfully",
      data: overview,
    });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (
  req,
  res,
  next
) => {
  try {
    const leaderboard =
      await getLeaderboardData();

    sendResponse({
      res,
      message: "Leaderboard fetched successfully",
      data: leaderboard,
    });
  } catch (error) {
    next(error);
  }
};
