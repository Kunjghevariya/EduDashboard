import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import lessonsRouter from "./routes/lesson.routes.js";
import usersRoutes from "./routes/user.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";
import env from "./config/env.js";
import { getHealth } from "./controllers/health.controller.js";

const app = express();
const allowedOrigins = new Set([
  env.CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);

app.disable("x-powered-by");

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.has(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(
        new Error("Origin not allowed by CORS")
      );
    },
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", getHealth);

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/lessons", lessonsRouter);
app.use("/api/users", usersRoutes);

app.use(errorHandler);

export default app;
