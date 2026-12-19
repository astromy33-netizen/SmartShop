import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const tokenKey = "smartstore_token";
const userKey = "smartstore_user";

const initialState = {
  user: loadFromStorage(userKey, null),
  token: localStorage.getItem(tokenKey) || null,
  status: "idle",
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("users").get("/");
      const user = data.find(
        (entry) => entry.email === email && entry.password === password
      );
      if (!user) {
        return rejectWithValue("invalid_credentials");
      }
      const token = `mock-token-${user.id}`;
      return { user, token };
    } catch (error) {
      return rejectWithValue("login_failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("users").post("/", {
        ...payload,
        role: payload.role || "user",
      });
      const token = `mock-token-${data.id}`;
      return { user: data, token };
    } catch (error) {
      return rejectWithValue("register_failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem(tokenKey);
      localStorage.removeItem(userKey);
      localStorage.removeItem("user");
    },
    updateProfile(state, action) {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("user", JSON.stringify(state.user));
      saveToStorage(userKey, state.user);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem(tokenKey, action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        saveToStorage(userKey, action.payload.user);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        localStorage.setItem(tokenKey, action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        saveToStorage(userKey, action.payload.user);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;
