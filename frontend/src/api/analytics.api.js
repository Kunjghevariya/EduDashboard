import api, {
  extractApiData,
} from "./axios";

export const getAnalytics = async () => {
  const response = await api.get(
    "/analytics"
  );

  return extractApiData(response);
};

export const getAnalyticsOverview =
  async () => {
    const response = await api.get(
      "/analytics/overview"
    );

    return extractApiData(response);
  };

export const getLeaderboard = async () => {
  const response = await api.get(
    "/analytics/leaderboard"
  );

  return extractApiData(response);
};
