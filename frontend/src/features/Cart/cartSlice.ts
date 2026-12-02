import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  discount: number;
}

const loadCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const initialState: CartState = { items: loadCart(), discount: 0 };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<Omit<CartItem, "quantity"> & { quantity?: number }>,
    ) => {
      const qty = action.payload.quantity ?? 1;

      const existing = state.items.find((i) => i.id === action.payload.id);

      if (existing) {
        existing.quantity += qty;
      } else {
        state.items.push({ ...action.payload, quantity: qty });
      }
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    changeQuantity: (
      state,
      action: PayloadAction<{ id: string; delta: number }>,
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);

      if (!item) return;

      item.quantity += action.payload.delta;

      if (item.quantity <= 0) {
        state.items = state.items.filter((i) => i.id !== item.id);
      }
    },

    applyDiscount: (state, action: PayloadAction<number>) => {
      state.discount = action.payload;
    },

    clearCart: (state) => {
      state.items = [];
      state.discount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  changeQuantity,
  clearCart,
  applyDiscount,
} = cartSlice.actions;

export default cartSlice.reducer;
