import { sendResponse } from "../utils/response.js";

export const getHealth = (req, res) => {
  sendResponse({
    res,
    message: "API is healthy",
    data: {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      environment: process.env.NODE_ENV || "development",
    },
  });
};
