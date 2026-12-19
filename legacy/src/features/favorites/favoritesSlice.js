import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";

const initialState = {
  entry: null,
  status: "idle",
  error: null,
};

export const fetchFavorites = createAsyncThunk(
  "favorites/fetchFavorites",
  async (userId, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("favorites").get("/");
      const entry = data.find((item) => item.userId === userId);
      return entry || null;
    } catch (error) {
      return rejectWithValue("Failed to load favorites");
    }
  }
);

export const toggleFavorite = createAsyncThunk(
  "favorites/toggleFavorite",
  async ({ userId, bookId }, { getState, rejectWithValue }) => {
    try {
      const { entry } = getState().favorites;
      if (!entry) {
        const { data } = await apiFor("favorites").post("/", {
          userId,
          bookIds: [bookId],
        });
        return data;
      }
      const exists = entry.bookIds.map(String).includes(String(bookId));
      const updatedIds = exists
        ? entry.bookIds.filter((id) => String(id) !== String(bookId))
        : [...entry.bookIds, bookId];
      const { data } = await apiFor("favorites").put(`/${entry.id}`, {
        ...entry,
        bookIds: updatedIds,
      });
      return data;
    } catch (error) {
      return rejectWithValue("Failed to update favorites");
    }
  }
);

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.entry = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.entry = action.payload;
      });
  },
});

export default favoritesSlice.reducer;
