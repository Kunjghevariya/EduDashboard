import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import analyticsService from "./analyticsService";

const initialState = {
  analytics: null,
  overview: null,
  leaderboard: [],
  notifications: [],

  isLoading: false,
  isOverviewLoading: false,
  isLeaderboardLoading: false,
  isError: false,
  message: "",
};

export const fetchAnalytics =
  createAsyncThunk(
    "analytics/fetch",

    async (_, thunkAPI) => {
      try {
        return await analyticsService.getAnalytics();
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const fetchAnalyticsOverview =
  createAsyncThunk(
    "analytics/fetchOverview",

    async (_, thunkAPI) => {
      try {
        return await analyticsService.getAnalyticsOverview();
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

export const fetchLeaderboard =
  createAsyncThunk(
    "analytics/fetchLeaderboard",

    async (_, thunkAPI) => {
      try {
        return await analyticsService.getLeaderboard();
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.response?.data?.message
        );
      }
    }
  );

const analyticsSlice = createSlice({
  name: "analytics",

  initialState,

  reducers: {
    appendNotification: (state, action) => {
      const nextNotification = {
        unread: true,
        ...action.payload,
      };

      state.notifications = [
        nextNotification,
        ...state.notifications.filter(
          (item) => item.id !== nextNotification.id
        ),
      ].slice(0, 8);
    },

    markNotificationsRead: (state) => {
      state.notifications = state.notifications.map(
        (notification) => ({
          ...notification,
          unread: false,
        })
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(
        fetchAnalytics.pending,
        (state) => {
          state.isLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        fetchAnalytics.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.isError = false;

          state.analytics =
            action.payload;
        }
      )

      .addCase(
        fetchAnalytics.rejected,
        (state, action) => {
          state.isLoading = false;

          state.isError = true;

          state.message = action.payload;
        }
      )

      .addCase(
        fetchAnalyticsOverview.pending,
        (state) => {
          state.isOverviewLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        fetchAnalyticsOverview.fulfilled,
        (state, action) => {
          state.isOverviewLoading = false;
          state.isError = false;
          state.overview = action.payload;
          state.notifications =
            action.payload.notifications || [];
        }
      )

      .addCase(
        fetchAnalyticsOverview.rejected,
        (state, action) => {
          state.isOverviewLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      )

      .addCase(
        fetchLeaderboard.pending,
        (state) => {
          state.isLeaderboardLoading = true;
          state.isError = false;
        }
      )

      .addCase(
        fetchLeaderboard.fulfilled,
        (state, action) => {
          state.isLeaderboardLoading = false;
          state.isError = false;
          state.leaderboard = action.payload;
        }
      )

      .addCase(
        fetchLeaderboard.rejected,
        (state, action) => {
          state.isLeaderboardLoading = false;
          state.isError = true;
          state.message = action.payload;
        }
      );
  },
});

export const {
  appendNotification,
  markNotificationsRead,
} = analyticsSlice.actions;

export default analyticsSlice.reducer;
