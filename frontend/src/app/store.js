import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";

import courseReducer from "../features/courses/courseSlice";

import quizReducer from "../features/quizzes/quizSlice";

import analyticsReducer from "../features/analytics/analyticsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    quiz: quizReducer,
    analytics: analyticsReducer,
  },
});