import { createSlice } from "@reduxjs/toolkit";
import { loadFromStorage, saveToStorage } from "../../utils/storage";

const storageKey = "smartstore_cart";

const initialState = {
  items: loadFromStorage(storageKey, []),
};

const persist = (state) => {
  saveToStorage(storageKey, state.items);
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      persist(state);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
      persist(state);
    },
    updateQty(state, action) {
      const { id, qty } = action.payload;
      const target = state.items.find((item) => item.id === id);
      if (target) {
        target.qty = qty;
        if (target.qty <= 0) {
          state.items = state.items.filter((item) => item.id !== id);
        }
      }
      persist(state);
    },
    clearCart(state) {
      state.items = [];
      persist(state);
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
