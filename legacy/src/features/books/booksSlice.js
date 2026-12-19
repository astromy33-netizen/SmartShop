import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiFor } from "../../services/api";

const initialState = {
  items: [],
  selected: null,
  status: "idle",
  error: null,
};

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("products").get("/");
      return data;
    } catch (error) {
      return rejectWithValue("Failed to load books");
    }
  }
);

export const fetchBookById = createAsyncThunk(
  "books/fetchBookById",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("products").get(`/${id}`);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to load book");
    }
  }
);

export const createBook = createAsyncThunk(
  "books/createBook",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("products").post("/", payload);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to create book");
    }
  }
);

export const updateBook = createAsyncThunk(
  "books/updateBook",
  async ({ id, payload }, { rejectWithValue }) => {
    try {
      const { data } = await apiFor("products").put(`/${id}`, payload);
      return data;
    } catch (error) {
      return rejectWithValue("Failed to update book");
    }
  }
);

export const deleteBook = createAsyncThunk(
  "books/deleteBook",
  async (id, { rejectWithValue }) => {
    try {
      await apiFor("products").delete(`/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue("Failed to delete book");
    }
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    clearSelected(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchBookById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selected = action.payload;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(createBook.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
        if (state.selected?.id === action.payload.id) {
          state.selected = action.payload;
        }
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  },
});

export const { clearSelected } = booksSlice.actions;
export default booksSlice.reducer;
