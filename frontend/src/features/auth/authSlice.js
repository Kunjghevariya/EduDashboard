import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import authService from "./authService";

const token = localStorage.getItem("token");

const initialState = {
  user: null,
  token: token || null,
  isAuthenticated: !!token,
  isBootstrapping: !!token,

  isLoading: false,
  isError: false,
  message: "",
};

export const login = createAsyncThunk(
  "auth/login",

  async (userData, thunkAPI) => {
    try {
      return await authService.loginUser(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",

  async (userData, thunkAPI) => {
    try {
      return await authService.registerUser(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Register failed"
      );
    }
  }
);

export const loadProfile = createAsyncThunk(
  "auth/loadProfile",
  async (_, thunkAPI) => {
    try {
      return await authService.getProfile();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Session expired"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isBootstrapping = false;

      localStorage.removeItem("token");
    },

    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {
    builder

      // LOGIN
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = "";

        state.isAuthenticated = true;
        state.isBootstrapping = false;

        state.user = action.payload.user;
        state.token = action.payload.token;

        localStorage.setItem(
          "token",
          action.payload.token
        );
      })

      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isBootstrapping = false;
        state.message = action.payload;
      })

      // REGISTER
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.message = "";
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.isBootstrapping = false;

        localStorage.setItem(
          "token",
          action.payload.token
        );
      })

      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.isBootstrapping = false;
        state.message = action.payload;
      })

      .addCase(loadProfile.pending, (state) => {
        state.isBootstrapping = true;
      })

      .addCase(
        loadProfile.fulfilled,
        (state, action) => {
          state.isBootstrapping = false;
          state.isAuthenticated = true;
          state.user = action.payload;
          state.isError = false;
          state.message = "";
        }
      )

      .addCase(
        loadProfile.rejected,
        (state, action) => {
          state.isBootstrapping = false;
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
          state.isError = true;
          state.message = action.payload;

          localStorage.removeItem("token");
        }
      );
  },
});

export const {
  logout,
  reset,
} = authSlice.actions;

export default authSlice.reducer;
