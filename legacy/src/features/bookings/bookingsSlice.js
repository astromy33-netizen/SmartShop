import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchBookings = createAsyncThunk(
  "bookings/fetchBookings",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("bookings").get("/");
      return data;
    } catch (error) {
      return rejectWithValue("Failed to load bookings");
    }
  }
);

export const createBooking = createAsyncThunk(
  "bookings/createBooking",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("bookings").post("/", payload);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to create booking");
    }
  }
);

const bookingsSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookings.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      });
  },
});

export default bookingsSlice.reducer;
