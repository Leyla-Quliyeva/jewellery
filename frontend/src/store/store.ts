import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "../services/productsApi";
import { setupListeners } from "@reduxjs/toolkit/query";
import cartReducer from "@/features/Cart/cartSlice";
import { ordersApi } from "@/services/ordersApi";
import { contactApi } from "@/services/contactApi";
import authReducer from "@/features/Auth/authSlice";
import { authApi } from "@/services/authApi";
import { usersApi } from "@/services/usersApi";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    cart: cartReducer,
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [usersApi.reducerPath]: usersApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(productsApi.middleware)
      .concat(ordersApi.middleware)
      .concat(contactApi.middleware)
      .concat(authApi.middleware)
      .concat(usersApi.middleware),
});
setupListeners(store.dispatch);

store.subscribe(() => {
  try {
    localStorage.setItem("cart", JSON.stringify(store.getState().cart.items));
  } catch (error) {
    console.log(error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
