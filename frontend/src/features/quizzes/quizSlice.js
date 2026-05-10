import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import quizService from "./quizService";

const initialState = {
  quizzes: [],
  currentQuiz: null,
  result: null,

  isLoading: false,
  isError: false,
  message: "",
};

export const fetchQuizzes =
  createAsyncThunk(
    "quiz/fetchAll",

    async (params = {}, thunkAPI) => {
      try {
        return await quizService.getQuizzes(
          params
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const fetchQuizById =
  createAsyncThunk(
    "quiz/fetchById",

    async (id, thunkAPI) => {
      try {
        return await quizService.getQuizById(
          id
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const submitQuizAnswers =
  createAsyncThunk(
    "quiz/submit",

    async (
      { quizId, answers },
      thunkAPI
    ) => {
      try {
        return await quizService.submitQuiz(
          quizId,
          answers
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

const quizSlice = createSlice({
  name: "quiz",

  initialState,

  reducers: {
    resetQuizState: (state) => {
      state.currentQuiz = null;
      state.result = null;
      state.isLoading = false;
      state.isError = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchQuizzes.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(
        fetchQuizzes.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.quizzes = action.payload;
        }
      )

      .addCase(
        fetchQuizzes.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(fetchQuizById.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.result = null;
      })

      .addCase(
        fetchQuizById.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.currentQuiz =
            action.payload;
        }
      )

      .addCase(
        fetchQuizById.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(
        submitQuizAnswers.pending,
        (state) => {
          state.isLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        submitQuizAnswers.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;
          state.result = action.payload;
        }
      )

      .addCase(
        submitQuizAnswers.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      );
  },
});

export const { resetQuizState } =
  quizSlice.actions;

export default quizSlice.reducer;
