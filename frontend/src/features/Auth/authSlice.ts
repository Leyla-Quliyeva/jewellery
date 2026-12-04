import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

interface AuthState {
  user: User | null;
  token: string | null;
}

const loadAuth = (): AuthState => {
  try {
    const saved = localStorage.getItem("auth");
    if (saved) return JSON.parse(saved);
  } catch {
    // localStorage boşdursa və ya xətalıdırsa, boş vəziyyətlə davam et
  }
  return { user: null, token: null };
};

const authSlice = createSlice({
  name: "auth",
  initialState: loadAuth(),
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("auth", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("auth");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;