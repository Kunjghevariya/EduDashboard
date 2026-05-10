import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import courseRoutes from "./routes/course.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import lessonsRouter from "./routes/lesson.routes.js";
import usersRoutes from "./routes/user.routes.js";

import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/lessons", lessonsRouter);
app.use("/api/users", usersRoutes);

app.use(errorHandler);

export default app;