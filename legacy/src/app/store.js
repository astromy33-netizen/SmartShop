import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import booksReducer from "../features/books/booksSlice";
import cartReducer from "../features/cart/cartSlice";
import favoritesReducer from "../features/favorites/favoritesSlice";
import ordersReducer from "../features/orders/ordersSlice";
import bookingsReducer from "../features/bookings/bookingsSlice";
import reviewsReducer from "../features/reviews/reviewsSlice";
import themeReducer from "../features/theme/themeSlice";
import toastReducer from "../features/toast/toastSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    books: booksReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    orders: ordersReducer,
    bookings: bookingsReducer,
    reviews: reviewsReducer,
    theme: themeReducer,
    toast: toastReducer,
  },
});
