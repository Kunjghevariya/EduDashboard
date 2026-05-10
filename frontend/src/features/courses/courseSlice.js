import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import courseService from "./courseService";

const initialState = {
  courses: [],
  selectedCourse: null,
  lessons: [],

  isLoading: false,
  isError: false,
  message: "",
};

export const fetchCourses =
  createAsyncThunk(
    "courses/fetchAll",

    async (params = {}, thunkAPI) => {
      try {
        return await courseService.getCourses(
          params
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const fetchCourseById =
  createAsyncThunk(
    "courses/fetchById",

    async (id, thunkAPI) => {
      try {
        return await courseService.getCourseById(id);
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const fetchLessons =
  createAsyncThunk(
    "courses/fetchLessons",

    async (courseId, thunkAPI) => {
      try {
        return await courseService.getLessonsByCourse(
          courseId
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const completeLesson =
  createAsyncThunk(
    "courses/completeLesson",

    async (lessonId, thunkAPI) => {
      try {
        return await courseService.markLessonComplete(
          lessonId
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

const courseSlice = createSlice({
  name: "courses",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchCourses.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(
        fetchCourses.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.courses = action.payload;
        }
      )

      .addCase(
        fetchCourses.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(
        fetchCourseById.pending,
        (state) => {
          state.isLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        fetchCourseById.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.selectedCourse =
            action.payload;
        }
      )

      .addCase(
        fetchCourseById.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(
        fetchLessons.pending,
        (state) => {
          state.isLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        fetchLessons.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.lessons = action.payload;
        }
      )

      .addCase(
        fetchLessons.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(
        completeLesson.pending,
        (state) => {
          state.isLoading = true;
        }
      )

      .addCase(
        completeLesson.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.lessons = state.lessons.map(
            (lesson) =>
              lesson.id === action.payload.id
                ? action.payload
                : lesson
          );

          if (state.selectedCourse?.lessons) {
            state.selectedCourse.lessons =
              state.selectedCourse.lessons.map(
                (lesson) =>
                  lesson.id === action.payload.id
                    ? action.payload
                    : lesson
              );
          }
        }
      )

      .addCase(
        completeLesson.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      );
  },
});

export default courseSlice.reducer;
