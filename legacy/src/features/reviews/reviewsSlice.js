import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchReviews = createAsyncThunk(
  "reviews/fetchReviews",
  async (bookId, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("reviews").get("/");
      return data.filter((review) => String(review.bookId) === String(bookId));
    } catch (error) {
      return rejectWithValue("Failed to load reviews");
    }
  }
);

export const createReview = createAsyncThunk(
  "reviews/createReview",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("reviews").post("/", payload);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to create review");
    }
  }
);

const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    clearReviews(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchReviews.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createReview.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      });
  },
});

export const { clearReviews } = reviewsSlice.actions;
export default reviewsSlice.reducer;
