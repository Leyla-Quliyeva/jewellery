import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "../services/productsApi";
import { setupListeners } from "@reduxjs/toolkit/query";
import cartReducer from "@/features/Cart/cartSlice";
import { ordersApi } from "@/services/ordersApi";
import { contactApi } from "@/services/contactApi";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    cart: cartReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(productsApi.middleware)
      .concat(ordersApi.middleware)
      .concat(contactApi.middleware),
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
