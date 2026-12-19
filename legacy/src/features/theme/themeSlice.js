import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const storageKey = "smartstore_theme";

const initialState = {
  mode: loadFromStorage(storageKey, "light"),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "light" ? "dark" : "light";
      saveToStorage(storageKey, state.mode);
    },
    setTheme(state, action) {
      state.mode = action.payload;
      saveToStorage(storageKey, state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
