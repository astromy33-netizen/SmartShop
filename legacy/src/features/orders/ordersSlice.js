import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("orders").get("/");
      return data;
    } catch (error) {
      return rejectWithValue("Failed to load orders");
    }
  }
);

export const createOrder = createAsyncThunk(
  "orders/createOrder",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("orders").post("/", payload);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to create order");
    }
  }
);

export const updateOrder = createAsyncThunk(
  "orders/updateOrder",
  async ({ id, payload }, { getState, rejectWithValue }) => {
    try {
      const current = getState().orders.items.find((item) => item.id === id);
      const { data } = await apiFor("orders").put(`/${id}`, {
        ...current,
        ...payload,
      });
      return data;
    } catch (error) {
      return rejectWithValue("Failed to update order");
    }
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      });
  },
});

export default ordersSlice.reducer;
